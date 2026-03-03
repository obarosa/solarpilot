"""Battery model helpers."""

from __future__ import annotations

import math

from solarpilot_core.types import BatteryConfig, EPSILON


def charge_efficiency(config: BatteryConfig) -> float:
    """Return the symmetric one-way efficiency used by the model."""

    return math.sqrt(config.roundtrip_efficiency)


def max_charge_delta_kwh(config: BatteryConfig, soc_kwh: float) -> float:
    """Return max additional stored energy for the current hour."""

    eta = charge_efficiency(config)
    room_by_capacity = max(0.0, config.capacity_kwh - soc_kwh)
    room_by_power = config.charge_limit_kw * eta
    return max(0.0, min(room_by_capacity, room_by_power))


def max_discharge_delta_kwh(config: BatteryConfig, soc_kwh: float) -> float:
    """Return max removable stored energy for the current hour."""

    eta = charge_efficiency(config)
    available = max(0.0, soc_kwh - config.min_soc_kwh)
    room_by_power = config.discharge_limit_kw / eta
    return max(0.0, min(available, room_by_power))


def charge_input_from_delta(config: BatteryConfig, stored_delta_kwh: float) -> float:
    """Convert stored energy delta into external charge energy."""

    if stored_delta_kwh <= EPSILON:
        return 0.0
    eta = charge_efficiency(config)
    return stored_delta_kwh / eta


def discharge_output_from_delta(config: BatteryConfig, stored_delta_kwh: float) -> float:
    """Convert removed stored energy into external delivered energy."""

    if stored_delta_kwh <= EPSILON:
        return 0.0
    eta = charge_efficiency(config)
    return stored_delta_kwh * eta

