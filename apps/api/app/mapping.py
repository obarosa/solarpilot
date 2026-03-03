"""Mapping between HTTP schemas and SolarPilot Core dataclasses."""

from __future__ import annotations

from typing import List

from solarpilot_core import (
    BatteryConfig,
    EVChargeSource,
    EVConfig,
    HorizonData,
    OptimizationInputs,
    Plan,
)

from app.schemas import (
    BatteryRequest,
    EVRequest,
    OptimizeRequest,
    PlanHourResponse,
    PlanResponse,
    ScenarioSummary,
)


SCENARIOS = (
    ScenarioSummary(id=1, name="solar_only"),
    ScenarioSummary(id=2, name="solar_battery"),
    ScenarioSummary(id=3, name="solar_battery_ev_deadline"),
)


def request_to_inputs(payload: OptimizeRequest) -> OptimizationInputs:
    """Convert a validated HTTP payload into SolarPilot Core inputs."""

    horizon = HorizonData(
        solar_kwh=list(payload.horizon.solar_kwh),
        load_kwh=list(payload.horizon.load_kwh),
        price_import_eur_per_kwh=list(payload.horizon.price_import_eur_per_kwh),
        price_export_eur_per_kwh=(
            None
            if payload.horizon.price_export_eur_per_kwh is None
            else list(payload.horizon.price_export_eur_per_kwh)
        ),
    )

    battery = _battery_to_core(payload.battery)
    ev = _ev_to_core(payload.ev)
    return OptimizationInputs(
        horizon=horizon,
        battery=battery,
        ev=ev,
        step_kwh=payload.step_kwh,
    )


def scenario_summaries() -> List[ScenarioSummary]:
    """Return the static scenario summaries exposed by the API."""

    return list(SCENARIOS)


def plan_to_response(plan: Plan) -> PlanResponse:
    """Serialize a SolarPilot Core plan into the HTTP response schema."""

    hours = [
        PlanHourResponse(
            hour=hour.hour,
            solar_kwh=hour.solar_kwh,
            load_kwh=hour.load_kwh,
            ev_charge_kwh=hour.ev_charge_kwh,
            battery_charge_kwh=hour.battery_charge_kwh,
            battery_discharge_kwh=hour.battery_discharge_kwh,
            grid_import_kwh=hour.grid_import_kwh,
            grid_export_kwh=hour.grid_export_kwh,
            battery_soc_end_kwh=hour.battery_soc_end_kwh,
            ev_soc_end_kwh=hour.ev_soc_end_kwh,
            reason=hour.reason.value,
        )
        for hour in plan.hours
    ]
    return PlanResponse(
        hours=hours,
        total_cost_eur=plan.total_cost_eur,
        total_import_kwh=plan.total_import_kwh,
        total_export_kwh=plan.total_export_kwh,
        self_consumption_ratio=plan.self_consumption_ratio,
        battery_cycles_estimate=plan.battery_cycles_estimate,
        ev_target_met=plan.ev_target_met,
        explanation=list(plan.explanation),
    )


def _battery_to_core(battery: BatteryRequest) -> BatteryConfig:
    if battery is None:
        return None
    return BatteryConfig(
        capacity_kwh=battery.capacity_kwh,
        soc_start_kwh=battery.soc_start_kwh,
        charge_limit_kw=battery.charge_limit_kw,
        discharge_limit_kw=battery.discharge_limit_kw,
        roundtrip_efficiency=battery.roundtrip_efficiency,
        min_soc_kwh=battery.min_soc_kwh,
        cycle_penalty_eur_per_kwh=battery.cycle_penalty_eur_per_kwh,
        allow_grid_charge=battery.allow_grid_charge,
    )


def _ev_to_core(ev: EVRequest) -> EVConfig:
    if ev is None:
        return None
    return EVConfig(
        capacity_kwh=ev.capacity_kwh,
        soc_start_kwh=ev.soc_start_kwh,
        target_soc_kwh=ev.target_soc_kwh,
        deadline_hour=ev.deadline_hour,
        charge_limit_kw=ev.charge_limit_kw,
        charge_source=EVChargeSource(ev.charge_source),
    )

