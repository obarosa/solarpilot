"""Grid settlement helpers."""

from __future__ import annotations

from typing import Tuple


def resolve_grid_flows(residual_load_kwh: float) -> Tuple[float, float]:
    """Split residual load into import and export with non-negative clamps."""

    grid_import_kwh = max(0.0, residual_load_kwh)
    grid_export_kwh = max(0.0, -residual_load_kwh)
    return grid_import_kwh, grid_export_kwh


def settlement_cost(
    grid_import_kwh: float,
    grid_export_kwh: float,
    price_import_eur_per_kwh: float,
    price_export_eur_per_kwh: float,
) -> float:
    """Return net grid settlement cost for the hour."""

    return (
        (grid_import_kwh * price_import_eur_per_kwh)
        - (grid_export_kwh * price_export_eur_per_kwh)
    )

