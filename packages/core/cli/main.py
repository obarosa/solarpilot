"""Command-line interface for SolarPilot Core."""

from __future__ import annotations

import argparse
import sys
from typing import List, Optional

from solarpilot_core import get_scenario, optimize_day


def build_parser() -> argparse.ArgumentParser:
    """Create the CLI parser."""

    parser = argparse.ArgumentParser(description="Run SolarPilot Core scenarios.")
    subparsers = parser.add_subparsers(dest="command", required=True)
    run_parser = subparsers.add_parser("run", help="Run a built-in scenario")
    run_parser.add_argument("--scenario", type=int, choices=[1, 2, 3], required=True)
    run_parser.add_argument("--print-hourly", action="store_true")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    """CLI entry point."""

    parser = build_parser()
    args = parser.parse_args(argv)
    if args.command == "run":
        plan = optimize_day(get_scenario(args.scenario))
        _print_summary(plan)
        if args.print_hourly:
            _print_hourly(plan)
        return 0
    return 2


def _print_summary(plan) -> None:
    print("SolarPilot Core")
    print("Total cost (EUR): %.2f" % plan.total_cost_eur)
    print("Total import (kWh): %.2f" % plan.total_import_kwh)
    print("Total export (kWh): %.2f" % plan.total_export_kwh)
    print("Self-consumption ratio: %.2f" % plan.self_consumption_ratio)
    print("Battery cycles estimate: %.2f" % plan.battery_cycles_estimate)
    print("EV target met: %s" % ("yes" if plan.ev_target_met else "no"))
    print("Explanation:")
    for line in plan.explanation:
        print("  - %s" % line)


def _print_hourly(plan) -> None:
    print(
        "hr  solar  load  ev_chg  bat_chg  bat_dis  grid_in  grid_out  bat_soc  ev_soc  reason"
    )
    for hour in plan.hours:
        print(
            "{hour:02d}  {solar:5.2f}  {load:4.2f}  {ev:6.2f}  {bch:7.2f}  {bdis:7.2f}  "
            "{gin:7.2f}  {gout:8.2f}  {bsoc:7.2f}  {esoc:6.2f}  {reason}".format(
                hour=hour.hour,
                solar=hour.solar_kwh,
                load=hour.load_kwh,
                ev=hour.ev_charge_kwh,
                bch=hour.battery_charge_kwh,
                bdis=hour.battery_discharge_kwh,
                gin=hour.grid_import_kwh,
                gout=hour.grid_export_kwh,
                bsoc=hour.battery_soc_end_kwh,
                esoc=hour.ev_soc_end_kwh,
                reason=hour.reason.value,
            )
        )


if __name__ == "__main__":
    sys.exit(main())
