"""Core types and validation helpers."""

from __future__ import annotations

from dataclasses import dataclass
from enum import Enum
from typing import List, Optional


EPSILON = 1e-9


class EVChargeSource(str, Enum):
    """Allowed EV charging source policies."""

    SOLAR_ONLY = "solar_only"
    SOLAR_AND_GRID = "solar_and_grid"


class PlanReason(str, Enum):
    """Closed set of hourly explanation reasons."""

    IDLE = "idle"
    SOLAR_PEAK = "solar_peak"
    EV_DEADLINE = "ev_deadline"
    BATTERY_CHARGE_SOLAR = "battery_charge_solar"
    BATTERY_CHARGE_GRID = "battery_charge_grid"
    BATTERY_DISCHARGE_PEAK = "battery_discharge_peak"
    EXPORT_SURPLUS = "export_surplus"
    GRID_SUPPORT = "grid_support"


def _coerce_float_list(values: List[float], label: str) -> List[float]:
    if not isinstance(values, list):
        raise ValueError("%s must be a list of floats" % label)
    coerced = [float(value) for value in values]
    for value in coerced:
        if value < -EPSILON:
            raise ValueError("%s contains negative values" % label)
    return coerced


@dataclass
class HorizonData:
    """Hourly energy and pricing inputs."""

    solar_kwh: List[float]
    load_kwh: List[float]
    price_import_eur_per_kwh: List[float]
    price_export_eur_per_kwh: Optional[List[float]] = None

    def __post_init__(self) -> None:
        self.solar_kwh = _coerce_float_list(self.solar_kwh, "solar_kwh")
        self.load_kwh = _coerce_float_list(self.load_kwh, "load_kwh")
        self.price_import_eur_per_kwh = _coerce_float_list(
            self.price_import_eur_per_kwh, "price_import_eur_per_kwh"
        )
        if self.price_export_eur_per_kwh is None:
            self.price_export_eur_per_kwh = [0.0] * len(self.solar_kwh)
        else:
            self.price_export_eur_per_kwh = _coerce_float_list(
                self.price_export_eur_per_kwh, "price_export_eur_per_kwh"
            )
        lengths = {
            len(self.solar_kwh),
            len(self.load_kwh),
            len(self.price_import_eur_per_kwh),
            len(self.price_export_eur_per_kwh),
        }
        if len(lengths) != 1:
            raise ValueError("all horizon arrays must share the same length")

    @property
    def hours(self) -> int:
        """Return horizon length."""

        return len(self.solar_kwh)


@dataclass
class BatteryConfig:
    """Battery configuration."""

    capacity_kwh: float
    soc_start_kwh: float
    charge_limit_kw: float
    discharge_limit_kw: float
    roundtrip_efficiency: float
    min_soc_kwh: float
    cycle_penalty_eur_per_kwh: float
    allow_grid_charge: bool = False

    def __post_init__(self) -> None:
        numeric = [
            ("capacity_kwh", self.capacity_kwh),
            ("soc_start_kwh", self.soc_start_kwh),
            ("charge_limit_kw", self.charge_limit_kw),
            ("discharge_limit_kw", self.discharge_limit_kw),
            ("min_soc_kwh", self.min_soc_kwh),
            ("cycle_penalty_eur_per_kwh", self.cycle_penalty_eur_per_kwh),
        ]
        for label, value in numeric:
            if float(value) < -EPSILON:
                raise ValueError("%s must be non-negative" % label)
        self.capacity_kwh = float(self.capacity_kwh)
        self.soc_start_kwh = float(self.soc_start_kwh)
        self.charge_limit_kw = float(self.charge_limit_kw)
        self.discharge_limit_kw = float(self.discharge_limit_kw)
        self.roundtrip_efficiency = float(self.roundtrip_efficiency)
        self.min_soc_kwh = float(self.min_soc_kwh)
        self.cycle_penalty_eur_per_kwh = float(self.cycle_penalty_eur_per_kwh)
        if self.capacity_kwh <= 0:
            raise ValueError("capacity_kwh must be positive")
        if self.soc_start_kwh > self.capacity_kwh + EPSILON:
            raise ValueError("soc_start_kwh cannot exceed capacity_kwh")
        if self.min_soc_kwh > self.soc_start_kwh + EPSILON:
            raise ValueError("min_soc_kwh cannot exceed soc_start_kwh")
        if self.min_soc_kwh > self.capacity_kwh + EPSILON:
            raise ValueError("min_soc_kwh cannot exceed capacity_kwh")
        if not (0.0 < self.roundtrip_efficiency <= 1.0):
            raise ValueError("roundtrip_efficiency must be in (0, 1]")


@dataclass
class EVConfig:
    """EV charging target and constraints."""

    capacity_kwh: float
    soc_start_kwh: float
    target_soc_kwh: float
    deadline_hour: int
    charge_limit_kw: float
    charge_source: EVChargeSource

    def __post_init__(self) -> None:
        numeric = [
            ("capacity_kwh", self.capacity_kwh),
            ("soc_start_kwh", self.soc_start_kwh),
            ("target_soc_kwh", self.target_soc_kwh),
            ("charge_limit_kw", self.charge_limit_kw),
        ]
        for label, value in numeric:
            if float(value) < -EPSILON:
                raise ValueError("%s must be non-negative" % label)
        self.capacity_kwh = float(self.capacity_kwh)
        self.soc_start_kwh = float(self.soc_start_kwh)
        self.target_soc_kwh = float(self.target_soc_kwh)
        self.charge_limit_kw = float(self.charge_limit_kw)
        self.deadline_hour = int(self.deadline_hour)
        if self.capacity_kwh <= 0:
            raise ValueError("capacity_kwh must be positive")
        if self.soc_start_kwh > self.capacity_kwh + EPSILON:
            raise ValueError("soc_start_kwh cannot exceed capacity_kwh")
        if self.target_soc_kwh > self.capacity_kwh + EPSILON:
            raise ValueError("target_soc_kwh cannot exceed capacity_kwh")
        if self.charge_limit_kw <= 0:
            raise ValueError("charge_limit_kw must be positive")
        if not isinstance(self.charge_source, EVChargeSource):
            self.charge_source = EVChargeSource(self.charge_source)


@dataclass
class OptimizationInputs:
    """Top-level optimizer contract."""

    horizon: HorizonData
    battery: Optional[BatteryConfig] = None
    ev: Optional[EVConfig] = None
    step_kwh: float = 0.5

    def __post_init__(self) -> None:
        self.step_kwh = float(self.step_kwh)
        if self.step_kwh <= 0:
            raise ValueError("step_kwh must be positive")
        if self.ev is not None and self.ev.deadline_hour >= self.horizon.hours:
            raise ValueError("deadline_hour must fall inside the horizon")
        if self.battery is not None:
            _assert_step_aligned(self.battery.capacity_kwh, self.step_kwh, "capacity_kwh")
            _assert_step_aligned(self.battery.soc_start_kwh, self.step_kwh, "soc_start_kwh")
            _assert_step_aligned(self.battery.min_soc_kwh, self.step_kwh, "min_soc_kwh")


@dataclass
class PlanHour:
    """Hourly plan output."""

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
    reason: PlanReason


@dataclass
class Plan:
    """Aggregated plan output."""

    hours: List[PlanHour]
    total_cost_eur: float
    total_import_kwh: float
    total_export_kwh: float
    self_consumption_ratio: float
    battery_cycles_estimate: float
    ev_target_met: bool
    explanation: List[str]


def _assert_step_aligned(value: float, step_kwh: float, label: str) -> None:
    units = value / step_kwh
    if abs(round(units) - units) > 1e-6:
        raise ValueError("%s must align with step_kwh=%s" % (label, step_kwh))

