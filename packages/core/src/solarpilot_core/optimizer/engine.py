"""Main optimizer engine."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, List, Tuple

from solarpilot_core.models.battery import (
    charge_input_from_delta,
    discharge_output_from_delta,
    max_charge_delta_kwh,
    max_discharge_delta_kwh,
)
from solarpilot_core.optimizer.heuristics import EVChargingPlan, plan_ev_charging
from solarpilot_core.optimizer.scoring import ev_shortfall_penalty, hourly_total_cost
from solarpilot_core.simulator.simulate import simulate_plan
from solarpilot_core.types import BatteryConfig, EPSILON, OptimizationInputs, Plan


@dataclass
class Transition:
    """Internal transition data for DP."""

    next_soc_units: int
    stored_delta_kwh: float


def optimize_day(inputs: OptimizationInputs) -> Plan:
    """Compute a 24-hour plan using EV heuristics plus battery DP."""

    ev_plan = plan_ev_charging(inputs)
    if inputs.battery is None:
        battery_actions = [0.0] * inputs.horizon.hours
    else:
        battery_actions = _optimize_battery_actions(inputs, ev_plan)
    plan = simulate_plan(inputs, ev_plan, battery_actions)
    if ev_plan.target_shortfall_kwh > EPSILON:
        plan.total_cost_eur += ev_shortfall_penalty(ev_plan.target_shortfall_kwh)
    return plan


def _optimize_battery_actions(
    inputs: OptimizationInputs, ev_plan: EVChargingPlan
) -> List[float]:
    battery = inputs.battery
    if battery is None:
        return [0.0] * inputs.horizon.hours
    step = inputs.step_kwh
    start_units = int(round(battery.soc_start_kwh / step))
    state_costs: Dict[int, Tuple[float, float, float]] = {
        start_units: (0.0, 0.0, 0.0),
    }
    backpointers: List[Dict[int, Transition]] = []

    for hour in range(inputs.horizon.hours):
        next_costs: Dict[int, Tuple[float, float, float]] = {}
        next_backpointer: Dict[int, Transition] = {}
        for soc_units, (cost_so_far, import_so_far, throughput_so_far) in state_costs.items():
            soc_kwh = soc_units * step
            for stored_delta_kwh in _candidate_actions(
                battery=battery,
                soc_kwh=soc_kwh,
                inputs=inputs,
                ev_plan=ev_plan,
                hour=hour,
            ):
                (
                    grid_import_kwh,
                    grid_export_kwh,
                    battery_charge_kwh,
                    battery_discharge_kwh,
                ) = _evaluate_action(
                    battery=battery,
                    soc_kwh=soc_kwh,
                    stored_delta_kwh=stored_delta_kwh,
                    inputs=inputs,
                    ev_plan=ev_plan,
                    hour=hour,
                )
                transition_cost = hourly_total_cost(
                    grid_import_kwh=grid_import_kwh,
                    grid_export_kwh=grid_export_kwh,
                    price_import_eur_per_kwh=inputs.horizon.price_import_eur_per_kwh[hour],
                    price_export_eur_per_kwh=inputs.horizon.price_export_eur_per_kwh[hour],
                    battery_charge_kwh=battery_charge_kwh,
                    battery_discharge_kwh=battery_discharge_kwh,
                    cycle_penalty_eur_per_kwh=battery.cycle_penalty_eur_per_kwh,
                )
                next_units = int(round((soc_kwh + stored_delta_kwh) / step))
                candidate = (
                    cost_so_far + transition_cost,
                    import_so_far + grid_import_kwh,
                    throughput_so_far + battery_charge_kwh + battery_discharge_kwh,
                )
                existing = next_costs.get(next_units)
                if existing is None or candidate < existing:
                    next_costs[next_units] = candidate
                    next_backpointer[next_units] = Transition(
                        next_soc_units=soc_units,
                        stored_delta_kwh=stored_delta_kwh,
                    )
        backpointers.append(next_backpointer)
        state_costs = next_costs

    best_final_units = min(state_costs, key=lambda units: state_costs[units])
    actions = [0.0] * inputs.horizon.hours
    current_units = best_final_units
    for hour in range(inputs.horizon.hours - 1, -1, -1):
        transition = backpointers[hour][current_units]
        actions[hour] = transition.stored_delta_kwh
        current_units = transition.next_soc_units
    return actions


def _candidate_actions(
    battery: BatteryConfig,
    soc_kwh: float,
    inputs: OptimizationInputs,
    ev_plan: EVChargingPlan,
    hour: int,
) -> List[float]:
    step = inputs.step_kwh
    candidates = [0.0]
    solar_surplus = _solar_surplus_after_ev(inputs, ev_plan, hour)
    house_deficit = _house_deficit(inputs, hour)

    max_charge_delta = max_charge_delta_kwh(battery, soc_kwh)
    units = int((max_charge_delta + EPSILON) / step)
    for index in range(1, units + 1):
        stored_delta_kwh = index * step
        charge_input_kwh = charge_input_from_delta(battery, stored_delta_kwh)
        if charge_input_kwh <= solar_surplus + EPSILON or battery.allow_grid_charge:
            candidates.append(stored_delta_kwh)

    max_discharge_delta = min(
        max_discharge_delta_kwh(battery, soc_kwh),
        _max_discharge_delta_for_load(battery, house_deficit),
    )
    units = int((max_discharge_delta + EPSILON) / step)
    for index in range(1, units + 1):
        candidates.append(-(index * step))
    return candidates


def _evaluate_action(
    battery: BatteryConfig,
    soc_kwh: float,
    stored_delta_kwh: float,
    inputs: OptimizationInputs,
    ev_plan: EVChargingPlan,
    hour: int,
) -> Tuple[float, float, float, float]:
    solar_surplus = _solar_surplus_after_ev(inputs, ev_plan, hour)
    house_deficit = _house_deficit(inputs, hour)
    ev_grid = ev_plan.grid_charge_kwh[hour]

    if stored_delta_kwh > EPSILON:
        battery_charge_kwh = charge_input_from_delta(battery, stored_delta_kwh)
        battery_charge_from_solar = min(battery_charge_kwh, solar_surplus)
        battery_charge_from_grid = battery_charge_kwh - battery_charge_from_solar
        if battery_charge_from_grid > EPSILON and not battery.allow_grid_charge:
            raise ValueError("grid charging is not allowed for this battery")
        raw_import = house_deficit + ev_grid + battery_charge_from_grid
        raw_export = solar_surplus - battery_charge_from_solar
        return max(0.0, raw_import), max(0.0, raw_export), battery_charge_kwh, 0.0

    if stored_delta_kwh < -EPSILON:
        battery_discharge_kwh = discharge_output_from_delta(battery, -stored_delta_kwh)
        raw_import = house_deficit - battery_discharge_kwh + ev_grid
        raw_export = solar_surplus
        return max(0.0, raw_import), max(0.0, raw_export), 0.0, battery_discharge_kwh

    raw_import = house_deficit + ev_grid
    raw_export = solar_surplus
    return max(0.0, raw_import), max(0.0, raw_export), 0.0, 0.0


def _solar_surplus_after_ev(inputs: OptimizationInputs, ev_plan: EVChargingPlan, hour: int) -> float:
    solar_surplus = max(0.0, inputs.horizon.solar_kwh[hour] - inputs.horizon.load_kwh[hour])
    return max(0.0, solar_surplus - ev_plan.solar_charge_kwh[hour])


def _house_deficit(inputs: OptimizationInputs, hour: int) -> float:
    return max(0.0, inputs.horizon.load_kwh[hour] - inputs.horizon.solar_kwh[hour])


def _max_discharge_delta_for_load(battery: BatteryConfig, house_deficit_kwh: float) -> float:
    if house_deficit_kwh <= EPSILON:
        return 0.0
    return house_deficit_kwh / (battery.roundtrip_efficiency ** 0.5)
