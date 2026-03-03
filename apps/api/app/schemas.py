"""Pydantic schemas for SolarPilot API."""

from __future__ import annotations

from typing import List, Literal, Optional

from pydantic import BaseModel


class HorizonRequest(BaseModel):
    """HTTP request schema for horizon data."""

    solar_kwh: List[float]
    load_kwh: List[float]
    price_import_eur_per_kwh: List[float]
    price_export_eur_per_kwh: Optional[List[float]] = None


class BatteryRequest(BaseModel):
    """HTTP request schema for battery configuration."""

    capacity_kwh: float
    soc_start_kwh: float
    charge_limit_kw: float
    discharge_limit_kw: float
    roundtrip_efficiency: float
    min_soc_kwh: float
    cycle_penalty_eur_per_kwh: float
    allow_grid_charge: bool = False


class EVRequest(BaseModel):
    """HTTP request schema for EV configuration."""

    capacity_kwh: float
    soc_start_kwh: float
    target_soc_kwh: float
    deadline_hour: int
    charge_limit_kw: float
    charge_source: Literal["solar_only", "solar_and_grid"]


class OptimizeRequest(BaseModel):
    """Top-level optimize request."""

    horizon: HorizonRequest
    battery: Optional[BatteryRequest] = None
    ev: Optional[EVRequest] = None
    step_kwh: float = 0.5


class HealthResponse(BaseModel):
    """Simple health response."""

    ok: bool


class ScenarioSummary(BaseModel):
    """Static scenario description returned by the API."""

    id: int
    name: str


class PlanHourResponse(BaseModel):
    """Serialized hourly plan output."""

    hour: int
    solar_kwh: float
    load_kwh: float
    ev_charge_kwh: float
    battery_charge_kwh: float
    battery_discharge_kwh: float
    grid_import_kwh: float
    grid_export_kwh: float
    battery_soc_end_kwh: float
    ev_soc_end_kwh: float
    reason: str


class PlanResponse(BaseModel):
    """Serialized top-level optimization plan."""

    hours: List[PlanHourResponse]
    total_cost_eur: float
    total_import_kwh: float
    total_export_kwh: float
    self_consumption_ratio: float
    battery_cycles_estimate: float
    ev_target_met: bool
    explanation: List[str]


class ErrorResponse(BaseModel):
    """Uniform error response for bad requests."""

    detail: List[str]

