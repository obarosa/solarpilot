"""Packaging entry point for SolarPilot API editable installs."""

from pathlib import Path

from setuptools import find_packages, setup


setup(
    name="solarpilot-api",
    version="0.1.0",
    description="Minimal FastAPI wrapper for SolarPilot Core.",
    long_description=Path("README.md").read_text(encoding="utf-8"),
    long_description_content_type="text/markdown",
    packages=find_packages("."),
    python_requires=">=3.9",
    install_requires=["fastapi", "uvicorn"],
)
