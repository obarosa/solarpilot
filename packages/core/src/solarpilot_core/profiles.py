"""Deterministic built-in scenarios for simulation and demos."""

from __future__ import annotations

from solarpilot_core.types import BatteryConfig, EVChargeSource, EVConfig, HorizonData, OptimizationInputs


def get_scenario(scenario_id: int) -> OptimizationInputs:
    """Return one of the built-in deterministic demo scenarios."""

    if scenario_id == 1:
        return OptimizationInputs(
            horizon=HorizonData(
                solar_kwh=[
                    0.0, 0.0, 0.0, 0.0, 0.0, 0.5, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0,
                    6.5, 6.0, 5.0, 3.5, 2.0, 1.0, 0.3, 0.0, 0.0, 0.0, 0.0, 0.0,
                ],
                load_kwh=[
                    1.2, 1.1, 1.0, 0.9, 0.9, 1.0, 1.3, 1.5, 1.2, 1.0, 0.9, 0.8,
                    0.8, 0.9, 1.0, 1.1, 1.3, 1.6, 2.0, 2.2, 2.0, 1.8, 1.5, 1.3,
                ],
                price_import_eur_per_kwh=[0.18] * 24,
                price_export_eur_per_kwh=[0.05] * 24,
            )
        )
    if scenario_id == 2:
        return OptimizationInputs(
            horizon=HorizonData(
                solar_kwh=[
                    0.0, 0.0, 0.0, 0.0, 0.0, 0.5, 1.0, 2.0, 3.0, 4.2, 5.2, 6.1,
                    6.6, 6.1, 5.2, 3.8, 2.1, 1.0, 0.3, 0.0, 0.0, 0.0, 0.0, 0.0,
                ],
                load_kwh=[
                    1.1, 1.0, 1.0, 0.9, 0.8, 0.9, 1.1, 1.4, 1.2, 1.0, 0.9, 0.8,
                    0.8, 0.9, 1.0, 1.2, 1.6, 2.2, 3.0, 3.4, 3.2, 2.6, 1.8, 1.3,
                ],
                price_import_eur_per_kwh=[
                    0.10, 0.10, 0.10, 0.10, 0.10, 0.10,
                    0.16, 0.16, 0.16, 0.16, 0.16, 0.16,
                    0.18, 0.18, 0.18, 0.18, 0.22, 0.28,
                    0.36, 0.36, 0.36, 0.36, 0.20, 0.14,
                ],
                price_export_eur_per_kwh=[0.05] * 24,
            ),
            battery=BatteryConfig(
                capacity_kwh=10.0,
                soc_start_kwh=2.0,
                charge_limit_kw=3.0,
                discharge_limit_kw=3.0,
                roundtrip_efficiency=0.9,
                min_soc_kwh=1.0,
                cycle_penalty_eur_per_kwh=0.02,
                allow_grid_charge=False,
            ),
        )
    if scenario_id == 3:
        return OptimizationInputs(
            horizon=HorizonData(
                solar_kwh=[
                    0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 0.6, 1.2, 2.2, 3.2, 4.4, 5.2,
                    5.6, 5.4, 4.4, 3.0, 1.6, 0.8, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0,
                ],
                load_kwh=[
                    0.9, 0.8, 0.8, 0.7, 0.7, 0.8, 1.0, 1.2, 1.1, 1.0, 0.9, 0.9,
                    0.9, 1.0, 1.1, 1.2, 1.6, 2.2, 2.8, 3.0, 2.6, 2.0, 1.4, 1.0,
                ],
                price_import_eur_per_kwh=[
                    0.09, 0.09, 0.09, 0.09, 0.09, 0.09, 0.09, 0.09,
                    0.16, 0.16, 0.16, 0.16, 0.17, 0.17, 0.18, 0.18,
                    0.22, 0.26, 0.34, 0.34, 0.34, 0.34, 0.24, 0.18,
                ],
                price_export_eur_per_kwh=[0.04] * 24,
            ),
            battery=BatteryConfig(
                capacity_kwh=13.5,
                soc_start_kwh=3.0,
                charge_limit_kw=3.0,
                discharge_limit_kw=3.0,
                roundtrip_efficiency=0.9,
                min_soc_kwh=1.5,
                cycle_penalty_eur_per_kwh=0.02,
                allow_grid_charge=True,
            ),
            ev=EVConfig(
                capacity_kwh=60.0,
                soc_start_kwh=10.0,
                target_soc_kwh=24.0,
                deadline_hour=7,
                charge_limit_kw=7.0,
                charge_source=EVChargeSource.SOLAR_AND_GRID,
            ),
        )
    raise ValueError("unsupported scenario_id: %s" % scenario_id)

