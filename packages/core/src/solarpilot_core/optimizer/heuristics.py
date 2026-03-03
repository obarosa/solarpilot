"""Heuristic planning helpers."""

from __future__ import annotations

from dataclasses import dataclass
from typing import List, Sequence

from solarpilot_core.models.ev import apply_charge, remaining_target_kwh
from solarpilot_core.types import EPSILON, EVChargeSource, OptimizationInputs, PlanReason


@dataclass
class EVChargingPlan:
    """Internal EV charging plan."""

    total_charge_kwh: List[float]
    solar_charge_kwh: List[float]
    grid_charge_kwh: List[float]
    soc_end_kwh: List[float]
    target_shortfall_kwh: float


def plan_ev_charging(inputs: OptimizationInputs) -> EVChargingPlan:
    """Plan deterministic EV charging before battery optimization."""

    hours = inputs.horizon.hours
    total = [0.0] * hours
    solar = [0.0] * hours
    grid = [0.0] * hours
    soc_end = [0.0] * hours

    if inputs.ev is None:
        return EVChargingPlan(total, solar, grid, soc_end, 0.0)

    ev = inputs.ev
    step = inputs.step_kwh
    eligible_hours = list(range(ev.deadline_hour + 1))
    solar_surplus = [
        max(0.0, inputs.horizon.solar_kwh[hour] - inputs.horizon.load_kwh[hour])
        for hour in eligible_hours
    ]

    if ev.charge_source == EVChargeSource.SOLAR_ONLY:
        ranked_hours = sorted(
            eligible_hours,
            key=lambda hour: (-solar_surplus[hour], hour),
        )
    else:
        ranked_hours = sorted(
            eligible_hours,
            key=lambda hour: (-solar_surplus[hour], hour),
        )

    required = remaining_target_kwh(ev, ev.soc_start_kwh)
    for hour in ranked_hours:
        if required <= EPSILON:
            break
        max_charge = min(
            ev.charge_limit_kw,
            max(0.0, ev.capacity_kwh - ev.soc_start_kwh),
        )
        max_by_source = solar_surplus[hour]
        charge_kwh = _floor_to_step(min(max_charge, max_by_source, required), step)
        if charge_kwh <= EPSILON:
            continue
        solar[hour] += charge_kwh
        total[hour] += charge_kwh
        required -= charge_kwh

    if ev.charge_source == EVChargeSource.SOLAR_AND_GRID and required > EPSILON:
        ranked_hours = sorted(
            eligible_hours,
            key=lambda hour: (inputs.horizon.price_import_eur_per_kwh[hour], hour),
        )
        for hour in ranked_hours:
            if required <= EPSILON:
                break
            max_charge = min(
                ev.charge_limit_kw,
                max(0.0, ev.capacity_kwh - ev.soc_start_kwh),
            )
            remaining_room = max(0.0, max_charge - total[hour])
            charge_kwh = _floor_to_step(min(remaining_room, required), step)
            if charge_kwh <= EPSILON:
                continue
            grid[hour] += charge_kwh
            total[hour] += charge_kwh
            required -= charge_kwh

    running_soc = ev.soc_start_kwh
    for hour in range(hours):
        running_soc = apply_charge(running_soc, total[hour], ev)
        soc_end[hour] = running_soc

    shortfall = max(0.0, ev.target_soc_kwh - soc_end[ev.deadline_hour])
    return EVChargingPlan(
        total_charge_kwh=total,
        solar_charge_kwh=solar,
        grid_charge_kwh=grid,
        soc_end_kwh=soc_end,
        target_shortfall_kwh=shortfall,
    )


def determine_plan_reason(
    ev_charge_kwh: float,
    battery_charge_kwh: float,
    battery_charge_from_grid_kwh: float,
    battery_discharge_kwh: float,
    grid_import_kwh: float,
    grid_export_kwh: float,
    solar_surplus_after_load_kwh: float,
) -> PlanReason:
    """Assign the highest-priority reason to the hour."""

    if ev_charge_kwh > EPSILON:
        return PlanReason.EV_DEADLINE
    if battery_discharge_kwh > EPSILON:
        return PlanReason.BATTERY_DISCHARGE_PEAK
    if battery_charge_from_grid_kwh > EPSILON:
        return PlanReason.BATTERY_CHARGE_GRID
    if battery_charge_kwh > EPSILON:
        return PlanReason.BATTERY_CHARGE_SOLAR
    if grid_export_kwh > EPSILON:
        return PlanReason.EXPORT_SURPLUS
    if solar_surplus_after_load_kwh > EPSILON:
        return PlanReason.SOLAR_PEAK
    if grid_import_kwh > EPSILON:
        return PlanReason.GRID_SUPPORT
    return PlanReason.IDLE


def build_explanation(reasons: Sequence[PlanReason]) -> List[str]:
    """Aggregate contiguous reasons into compact explanation blocks."""

    if not reasons:
        return []
    explanation = []
    block_reason = reasons[0]
    block_start = 0
    for hour in range(1, len(reasons) + 1):
        if hour < len(reasons) and reasons[hour] == block_reason:
            continue
        block_end = hour - 1
        if block_start == block_end:
            label = "hour %s: %s" % (block_start, block_reason.value)
        else:
            label = "hours %s-%s: %s" % (block_start, block_end, block_reason.value)
        explanation.append(label)
        if hour < len(reasons):
            block_start = hour
            block_reason = reasons[hour]
    return explanation


def _floor_to_step(value: float, step: float) -> float:
    if value <= EPSILON:
        return 0.0
    units = int((value + EPSILON) / step)
    return max(0.0, units * step)
