"""KPI calculations."""

from __future__ import annotations

from dataclasses import dataclass
from typing import List, Optional

from solarpilot_core.types import BatteryConfig, EPSILON, EVConfig, PlanHour


@dataclass
class MetricsSummary:
    """Aggregated metrics derived from hourly plan outputs."""

    total_import_kwh: float
    total_export_kwh: float
    self_consumption_ratio: float
    battery_cycles_estimate: float
    ev_target_met: bool


def compute_metrics(
    hours: List[PlanHour],
    battery: Optional[BatteryConfig],
    ev: Optional[EVConfig],
    ev_deadline_soc_kwh: float,
    ev_target_shortfall_kwh: float,
) -> MetricsSummary:
    """Aggregate hourly plan outputs into KPIs."""

    total_import_kwh = sum(hour.grid_import_kwh for hour in hours)
    total_export_kwh = sum(hour.grid_export_kwh for hour in hours)
    solar_total_kwh = sum(hour.solar_kwh for hour in hours)
    battery_charge_total_kwh = sum(hour.battery_charge_kwh for hour in hours)
    battery_discharge_total_kwh = sum(hour.battery_discharge_kwh for hour in hours)

    if solar_total_kwh <= EPSILON:
        self_consumption_ratio = 0.0
    else:
        self_consumption_ratio = max(0.0, min(1.0, (solar_total_kwh - total_export_kwh) / solar_total_kwh))

    if battery is None:
        battery_cycles_estimate = 0.0
    else:
        battery_cycles_estimate = 0.5 * (
            battery_charge_total_kwh + battery_discharge_total_kwh
        ) / battery.capacity_kwh

    ev_target_met = True
    if ev is not None:
        ev_target_met = ev_deadline_soc_kwh + EPSILON >= ev.target_soc_kwh and ev_target_shortfall_kwh <= EPSILON

    return MetricsSummary(
        total_import_kwh=total_import_kwh,
        total_export_kwh=total_export_kwh,
        self_consumption_ratio=self_consumption_ratio,
        battery_cycles_estimate=battery_cycles_estimate,
        ev_target_met=ev_target_met,
    )
