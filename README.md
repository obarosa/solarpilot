# SolarPilot

SolarPilot is an energy optimization stack for homes with solar generation, a home battery, and optionally an electric vehicle.

This monorepo contains:

- `packages/core`: deterministic optimization engine and simulator
- `apps/api`: FastAPI wrapper around the core
- `apps/landing`: Next.js landing page with a live demo

## Architecture

`packages/core` -> `apps/api` -> `apps/landing`

- The Core computes a 24-hour plan with costs, flows, KPIs, and explanations.
- The API exposes that plan over HTTP.
- The Landing calls the API directly from the browser and renders the live demo.

## Repository Structure

```text
solarpilot/
  apps/
    landing/
    api/
  packages/
    core/
  docs/
    screenshots/
  README.md
  LICENSE
  .gitignore
```

## Local Development

### Core

Run these commands from the monorepo root:

```bash
cd packages/core
python3 -m venv .venv
source .venv/bin/activate
python -m ensurepip --upgrade
python -m pip install --upgrade pip setuptools wheel
python -m pip install -e ".[dev]"
pytest
python -m cli.main run --scenario 3 --print-hourly
```

If `venv` is missing `pip` on some macOS installs, run `python -m ensurepip --upgrade`.

### API

```bash
cd apps/api
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -e ../../packages/core
python -m pip install -e .
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Landing

```bash
cd apps/landing
cp .env.example .env.local
npm install
npm run dev
```

The landing expects `NEXT_PUBLIC_SOLARPILOT_API_BASE` to point to the running API, for example `http://127.0.0.1:8000`.

## Main API Endpoints

- `GET /health`
- `GET /scenarios`
- `GET /scenario/{id}/optimize`
- `POST /optimize`

## Optional Deploy Notes

- Landing: Vercel
- API: Render or another Python host
- Core: packaged and installed as a dependency of the API

## v0.1 Limitations

- deterministic simplified optimization model
- no authentication
- no database
- no hardware integrations
- no cloud orchestration
- no machine learning

## Short Roadmap

- richer scenarios and input profiles
- real tariff and device integrations
- cloud orchestration around the core
- edge runtime for local and offline decisions
