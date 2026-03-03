"""Scoring helpers for optimization."""

from __future__ import annotations

from solarpilot_core.models.grid import settlement_cost


def battery_throughput_penalty(
    battery_charge_kwh: float,
    battery_discharge_kwh: float,
    cycle_penalty_eur_per_kwh: float,
) -> float:
    """Penalize battery throughput to approximate wear cost."""

    throughput_kwh = battery_charge_kwh + battery_discharge_kwh
    return throughput_kwh * cycle_penalty_eur_per_kwh


def hourly_total_cost(
    grid_import_kwh: float,
    grid_export_kwh: float,
    price_import_eur_per_kwh: float,
    price_export_eur_per_kwh: float,
    battery_charge_kwh: float,
    battery_discharge_kwh: float,
    cycle_penalty_eur_per_kwh: float,
) -> float:
    """Return the optimizer cost contribution for a single hour."""

    return settlement_cost(
        grid_import_kwh=grid_import_kwh,
        grid_export_kwh=grid_export_kwh,
        price_import_eur_per_kwh=price_import_eur_per_kwh,
        price_export_eur_per_kwh=price_export_eur_per_kwh,
    ) + battery_throughput_penalty(
        battery_charge_kwh=battery_charge_kwh,
        battery_discharge_kwh=battery_discharge_kwh,
        cycle_penalty_eur_per_kwh=cycle_penalty_eur_per_kwh,
    )


def ev_shortfall_penalty(shortfall_kwh: float) -> float:
    """Return the terminal EV target miss penalty."""

    return shortfall_kwh * 100.0

