"""Basic optimizer behavior tests."""

from __future__ import annotations

from dataclasses import replace

from solarpilot_core import (
    EVChargeSource,
    EVConfig,
    HorizonData,
    OptimizationInputs,
    PlanReason,
    get_scenario,
    optimize_day,
)


def test_invalid_horizon_lengths_raise_value_error() -> None:
    _assert_raises(
        ValueError,
        lambda: HorizonData(
            solar_kwh=[0.0] * 24,
            load_kwh=[0.0] * 23,
            price_import_eur_per_kwh=[0.2] * 24,
        ),
    )


def test_solar_only_without_assets_exports_surplus_and_imports_deficit() -> None:
    horizon = HorizonData(
        solar_kwh=[2.0] + [0.0] * 23,
        load_kwh=[1.0, 1.5] + [0.0] * 22,
        price_import_eur_per_kwh=[0.2] * 24,
        price_export_eur_per_kwh=[0.05] * 24,
    )
    plan = optimize_day(OptimizationInputs(horizon=horizon))

    assert _approx_equal(plan.hours[0].grid_export_kwh, 1.0)
    assert _approx_equal(plan.hours[0].grid_import_kwh, 0.0)
    assert _approx_equal(plan.hours[1].grid_import_kwh, 1.5)
    assert _approx_equal(plan.hours[1].grid_export_kwh, 0.0)


def test_ev_solar_only_never_uses_grid_energy() -> None:
    horizon = HorizonData(
        solar_kwh=[2.0, 2.0] + [0.0] * 22,
        load_kwh=[0.0] * 24,
        price_import_eur_per_kwh=[0.1] * 24,
    )
    ev = EVConfig(
        capacity_kwh=10.0,
        soc_start_kwh=0.0,
        target_soc_kwh=3.0,
        deadline_hour=1,
        charge_limit_kw=2.0,
        charge_source=EVChargeSource.SOLAR_ONLY,
    )
    plan = optimize_day(OptimizationInputs(horizon=horizon, ev=ev))

    assert plan.ev_target_met is True
    assert sum(hour.grid_import_kwh for hour in plan.hours) == 0.0


def test_battery_respects_limits_and_never_charges_and_discharges_simultaneously() -> None:
    plan = optimize_day(get_scenario(2))

    for hour in plan.hours:
        assert hour.battery_charge_kwh >= 0.0
        assert hour.battery_discharge_kwh >= 0.0
        assert not (
            hour.battery_charge_kwh > 1e-9 and hour.battery_discharge_kwh > 1e-9
        )
        assert hour.battery_soc_end_kwh >= 1.0 - 1e-9
        assert hour.battery_charge_kwh <= 3.0 + 1e-9
        assert hour.battery_discharge_kwh <= 3.0 + 1e-9


def test_high_cycle_penalty_reduces_battery_usage() -> None:
    low_penalty_inputs = get_scenario(2)
    high_penalty_inputs = replace(
        low_penalty_inputs,
        battery=replace(
            low_penalty_inputs.battery,
            cycle_penalty_eur_per_kwh=0.50,
        ),
    )

    low_penalty_plan = optimize_day(low_penalty_inputs)
    high_penalty_plan = optimize_day(high_penalty_inputs)

    low_throughput = sum(
        hour.battery_charge_kwh + hour.battery_discharge_kwh
        for hour in low_penalty_plan.hours
    )
    high_throughput = sum(
        hour.battery_charge_kwh + hour.battery_discharge_kwh
        for hour in high_penalty_plan.hours
    )

    assert high_throughput < low_throughput


def test_deadline_hour_is_inclusive_for_ev_target() -> None:
    horizon = HorizonData(
        solar_kwh=[0.0] * 24,
        load_kwh=[0.0] * 24,
        price_import_eur_per_kwh=[0.1] * 24,
    )
    ev = EVConfig(
        capacity_kwh=10.0,
        soc_start_kwh=0.0,
        target_soc_kwh=2.0,
        deadline_hour=1,
        charge_limit_kw=1.0,
        charge_source=EVChargeSource.SOLAR_AND_GRID,
    )
    plan = optimize_day(OptimizationInputs(horizon=horizon, ev=ev))

    assert plan.ev_target_met is True
    assert _approx_equal(plan.hours[1].ev_soc_end_kwh, 2.0)


def test_grid_flows_never_negative_and_reasons_use_closed_enum() -> None:
    plan = optimize_day(get_scenario(3))

    for hour in plan.hours:
        assert hour.grid_import_kwh >= 0.0
        assert hour.grid_export_kwh >= 0.0
        assert isinstance(hour.reason, PlanReason)


def _approx_equal(left: float, right: float, tolerance: float = 1e-6) -> bool:
    return abs(left - right) <= tolerance


def _assert_raises(expected_exception, callback) -> None:
    try:
        callback()
    except expected_exception:
        return
    raise AssertionError("expected %s to be raised" % expected_exception.__name__)
