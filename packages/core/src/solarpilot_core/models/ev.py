"""EV model helpers."""

from __future__ import annotations

from solarpilot_core.types import EVConfig, EPSILON


def remaining_target_kwh(config: EVConfig, soc_kwh: float) -> float:
    """Return remaining energy required to hit the target SOC."""

    return max(0.0, config.target_soc_kwh - soc_kwh)


def max_hourly_charge_kwh(config: EVConfig, soc_kwh: float) -> float:
    """Return max EV charge allowed for the hour and SOC."""

    remaining_capacity = max(0.0, config.capacity_kwh - soc_kwh)
    return max(0.0, min(config.charge_limit_kw, remaining_capacity))


def apply_charge(soc_kwh: float, charge_kwh: float, config: EVConfig) -> float:
    """Advance EV SOC by one hourly charge action."""

    if charge_kwh < -EPSILON:
        raise ValueError("charge_kwh must be non-negative")
    next_soc = soc_kwh + charge_kwh
    if next_soc > config.capacity_kwh + EPSILON:
        raise ValueError("EV charge exceeds battery capacity")
    return next_soc

