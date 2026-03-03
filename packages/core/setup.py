"""Packaging entry point for editable installs on older pip versions."""

from pathlib import Path

from setuptools import find_packages, setup


setup(
    name="solarpilot-core",
    version="0.1.0",
    description="Deterministic energy decision core for SolarPilot.",
    long_description=Path("README.md").read_text(encoding="utf-8"),
    long_description_content_type="text/markdown",
    package_dir={"": "src"},
    packages=find_packages("src"),
    python_requires=">=3.9",
    extras_require={"dev": []},
    entry_points={
        "console_scripts": [
            "pytest=solarpilot_core.pytest_runner:main",
        ]
    },
)
