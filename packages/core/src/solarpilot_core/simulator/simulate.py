"""Deterministic replay of optimizer actions."""

from __future__ import annotations

from typing import List

from solarpilot_core.models.battery import charge_input_from_delta, discharge_output_from_delta
from solarpilot_core.optimizer.heuristics import EVChargingPlan, build_explanation, determine_plan_reason
from solarpilot_core.optimizer.scoring import battery_throughput_penalty
from solarpilot_core.simulator.metrics import compute_metrics
from solarpilot_core.types import EPSILON, OptimizationInputs, Plan, PlanHour


def simulate_plan(
    inputs: OptimizationInputs,
    ev_plan: EVChargingPlan,
    battery_actions: List[float],
) -> Plan:
    """Replay the chosen actions and compute all outputs."""

    if len(battery_actions) != inputs.horizon.hours:
        raise ValueError("battery_actions must match the horizon length")

    hours = []
    reasons = []
    battery_soc = inputs.battery.soc_start_kwh if inputs.battery is not None else 0.0
    ev_soc = inputs.ev.soc_start_kwh if inputs.ev is not None else 0.0
    total_cost_eur = 0.0
    ev_deadline_soc = ev_soc

    for hour in range(inputs.horizon.hours):
        solar_kwh = inputs.horizon.solar_kwh[hour]
        load_kwh = inputs.horizon.load_kwh[hour]
        solar_after_load = max(0.0, solar_kwh - load_kwh)
        house_deficit = max(0.0, load_kwh - solar_kwh)
        ev_solar_kwh = ev_plan.solar_charge_kwh[hour]
        ev_grid_kwh = ev_plan.grid_charge_kwh[hour]
        solar_after_ev = max(0.0, solar_after_load - ev_solar_kwh)
        stored_delta_kwh = battery_actions[hour]

        battery_charge_kwh = 0.0
        battery_discharge_kwh = 0.0
        battery_charge_from_grid_kwh = 0.0
        grid_import_raw = house_deficit + ev_grid_kwh
        grid_export_raw = solar_after_ev

        if inputs.battery is not None and stored_delta_kwh > EPSILON:
            battery_charge_kwh = charge_input_from_delta(inputs.battery, stored_delta_kwh)
            battery_charge_from_solar_kwh = min(battery_charge_kwh, solar_after_ev)
            battery_charge_from_grid_kwh = battery_charge_kwh - battery_charge_from_solar_kwh
            if battery_charge_from_grid_kwh > EPSILON and not inputs.battery.allow_grid_charge:
                raise ValueError("battery grid charging is disabled")
            if battery_soc + stored_delta_kwh > inputs.battery.capacity_kwh + EPSILON:
                raise ValueError("battery SOC exceeds capacity")
            battery_soc += stored_delta_kwh
            grid_import_raw = house_deficit + ev_grid_kwh + battery_charge_from_grid_kwh
            grid_export_raw = solar_after_ev - battery_charge_from_solar_kwh
        elif inputs.battery is not None and stored_delta_kwh < -EPSILON:
            stored_removed_kwh = -stored_delta_kwh
            battery_discharge_kwh = discharge_output_from_delta(inputs.battery, stored_removed_kwh)
            if battery_soc - stored_removed_kwh < inputs.battery.min_soc_kwh - EPSILON:
                raise ValueError("battery SOC falls below min_soc_kwh")
            if battery_discharge_kwh > house_deficit + EPSILON:
                raise ValueError("battery discharge cannot exceed house deficit")
            battery_soc -= stored_removed_kwh
            grid_import_raw = house_deficit - battery_discharge_kwh + ev_grid_kwh
            grid_export_raw = solar_after_ev

        if inputs.battery is not None:
            if battery_charge_kwh > inputs.battery.charge_limit_kw + EPSILON:
                raise ValueError("battery charge exceeds charge_limit_kw")
            if battery_discharge_kwh > inputs.battery.discharge_limit_kw + EPSILON:
                raise ValueError("battery discharge exceeds discharge_limit_kw")

        ev_charge_kwh = ev_plan.total_charge_kwh[hour]
        if inputs.ev is not None:
            ev_soc += ev_charge_kwh
            if ev_soc > inputs.ev.capacity_kwh + EPSILON:
                raise ValueError("EV SOC exceeds capacity")
            if hour == inputs.ev.deadline_hour:
                ev_deadline_soc = ev_soc

        grid_import_kwh = max(0.0, grid_import_raw)
        grid_export_kwh = max(0.0, grid_export_raw)
        if grid_import_kwh < -EPSILON or grid_export_kwh < -EPSILON:
            raise ValueError("grid flows must be non-negative")

        reason = determine_plan_reason(
            ev_charge_kwh=ev_charge_kwh,
            battery_charge_kwh=battery_charge_kwh,
            battery_charge_from_grid_kwh=battery_charge_from_grid_kwh,
            battery_discharge_kwh=battery_discharge_kwh,
            grid_import_kwh=grid_import_kwh,
            grid_export_kwh=grid_export_kwh,
            solar_surplus_after_load_kwh=solar_after_load,
        )
        reasons.append(reason)
        hours.append(
            PlanHour(
                hour=hour,
                solar_kwh=solar_kwh,
                load_kwh=load_kwh,
                ev_charge_kwh=ev_charge_kwh,
                battery_charge_kwh=battery_charge_kwh,
                battery_discharge_kwh=battery_discharge_kwh,
                grid_import_kwh=grid_import_kwh,
                grid_export_kwh=grid_export_kwh,
                battery_soc_end_kwh=battery_soc,
                ev_soc_end_kwh=ev_soc,
                reason=reason,
            )
        )
        total_cost_eur += (
            grid_import_kwh * inputs.horizon.price_import_eur_per_kwh[hour]
            - grid_export_kwh * inputs.horizon.price_export_eur_per_kwh[hour]
            + (
                battery_throughput_penalty(
                    battery_charge_kwh=battery_charge_kwh,
                    battery_discharge_kwh=battery_discharge_kwh,
                    cycle_penalty_eur_per_kwh=inputs.battery.cycle_penalty_eur_per_kwh,
                )
                if inputs.battery is not None
                else 0.0
            )
        )

    metrics = compute_metrics(
        hours=hours,
        battery=inputs.battery,
        ev=inputs.ev,
        ev_deadline_soc_kwh=ev_deadline_soc,
        ev_target_shortfall_kwh=ev_plan.target_shortfall_kwh,
    )
    return Plan(
        hours=hours,
        total_cost_eur=total_cost_eur,
        total_import_kwh=metrics.total_import_kwh,
        total_export_kwh=metrics.total_export_kwh,
        self_consumption_ratio=metrics.self_consumption_ratio,
        battery_cycles_estimate=metrics.battery_cycles_estimate,
        ev_target_met=metrics.ev_target_met,
        explanation=build_explanation(reasons),
    )
