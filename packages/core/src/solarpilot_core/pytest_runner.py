"""Very small offline test runner exposed as the `pytest` command."""

from __future__ import annotations

import importlib.util
import inspect
import pathlib
import sys
import traceback


def main() -> int:
    """Discover and execute test functions under ./tests."""

    root = pathlib.Path.cwd()
    tests_dir = root / "tests"
    if not tests_dir.exists():
        print("tests directory not found")
        return 1

    failures = 0
    test_files = sorted(tests_dir.glob("test_*.py"))
    for path in test_files:
        spec = importlib.util.spec_from_file_location(path.stem, str(path))
        module = importlib.util.module_from_spec(spec)
        assert spec.loader is not None
        spec.loader.exec_module(module)
        for name, function in inspect.getmembers(module, inspect.isfunction):
            if not name.startswith("test_"):
                continue
            try:
                function()
                print("PASS %s::%s" % (path.name, name))
            except Exception:
                failures += 1
                print("FAIL %s::%s" % (path.name, name))
                traceback.print_exc()
    if failures:
        print("%s tests failed" % failures)
        return 1
    print("%s files passed" % len(test_files))
    return 0


if __name__ == "__main__":
    sys.exit(main())

