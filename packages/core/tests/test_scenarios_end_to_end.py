"""End-to-end scenario tests."""

from __future__ import annotations

from dataclasses import replace

from solarpilot_core import EVChargeSource, get_scenario, optimize_day


def test_scenario_2_beats_no_battery_baseline_and_reduces_peak_import() -> None:
    inputs = get_scenario(2)
    plan = optimize_day(inputs)
    baseline_cost, baseline_peak_import = _naive_baseline(inputs)

    optimized_peak_import = sum(plan.hours[hour].grid_import_kwh for hour in range(18, 22))

    assert sum(hour.battery_charge_kwh for hour in plan.hours) > 0.0
    assert sum(hour.battery_discharge_kwh for hour in plan.hours) > 0.0
    assert plan.total_cost_eur < baseline_cost
    assert optimized_peak_import < baseline_peak_import


def test_scenario_2_high_cycle_penalty_reduces_throughput() -> None:
    inputs = get_scenario(2)
    expensive_battery_inputs = replace(
        inputs,
        battery=replace(inputs.battery, cycle_penalty_eur_per_kwh=0.50),
    )

    low_penalty_plan = optimize_day(inputs)
    high_penalty_plan = optimize_day(expensive_battery_inputs)

    low_penalty_throughput = sum(
        hour.battery_charge_kwh + hour.battery_discharge_kwh
        for hour in low_penalty_plan.hours
    )
    high_penalty_throughput = sum(
        hour.battery_charge_kwh + hour.battery_discharge_kwh
        for hour in high_penalty_plan.hours
    )

    assert high_penalty_throughput < low_penalty_throughput
    assert high_penalty_plan.total_cost_eur >= low_penalty_plan.total_cost_eur


def test_scenario_3_meets_ev_target_and_beats_naive_baseline() -> None:
    inputs = get_scenario(3)
    plan = optimize_day(inputs)
    baseline_cost, _ = _naive_baseline(inputs)

    assert plan.ev_target_met is True
    assert plan.hours[inputs.ev.deadline_hour].ev_soc_end_kwh >= inputs.ev.target_soc_kwh
    assert plan.total_cost_eur < baseline_cost
    assert len(plan.explanation) < len(plan.hours)
    assert all(line.startswith("hour") or line.startswith("hours") for line in plan.explanation)


def _naive_baseline(inputs):
    ev = inputs.ev
    ev_soc = ev.soc_start_kwh if ev is not None else 0.0
    total_cost = 0.0
    peak_import = 0.0

    for hour in range(inputs.horizon.hours):
        solar_kwh = inputs.horizon.solar_kwh[hour]
        load_kwh = inputs.horizon.load_kwh[hour]
        solar_after_load = max(0.0, solar_kwh - load_kwh)
        grid_import_kwh = max(0.0, load_kwh - solar_kwh)
        grid_export_kwh = solar_after_load

        if ev is not None and hour <= ev.deadline_hour and ev_soc < ev.target_soc_kwh:
            remaining = ev.target_soc_kwh - ev_soc
            ev_charge_kwh = min(ev.charge_limit_kw, remaining)
            if ev.charge_source == EVChargeSource.SOLAR_ONLY:
                ev_solar_kwh = min(ev_charge_kwh, solar_after_load)
                ev_grid_kwh = 0.0
                ev_charge_kwh = ev_solar_kwh
            else:
                ev_solar_kwh = min(ev_charge_kwh, solar_after_load)
                ev_grid_kwh = ev_charge_kwh - ev_solar_kwh
            solar_after_load -= ev_solar_kwh
            grid_import_kwh += ev_grid_kwh
            grid_export_kwh = solar_after_load
            ev_soc += ev_charge_kwh

        total_cost += (
            grid_import_kwh * inputs.horizon.price_import_eur_per_kwh[hour]
            - grid_export_kwh * inputs.horizon.price_export_eur_per_kwh[hour]
        )

        if hour in (18, 19, 20, 21):
            peak_import += grid_import_kwh

    return total_cost, peak_import

