# SolarPilot API v0.1

SolarPilot API is a minimal HTTP wrapper around `solarpilot_core`. It exposes the deterministic optimization engine over FastAPI so the core can be called from the landing page, a local edge service, or any other HTTP client.

The API is intentionally small:

- `GET /health`
- `GET /scenarios`
- `GET /scenario/{id}/optimize`
- `POST /optimize`

There is no auth, database, UI, external integrations, or LLM usage in this project.

## Requirements

- Python 3.9+
- monorepo checkout with the core available at `../../packages/core`

## Setup

Run these commands from `apps/api`:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e ../../packages/core
pip install -e .
```

If your `pip` is older and editable installs try to force PEP 517 build isolation, this repository includes `setup.py` for compatibility.

## Run the API

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Example requests

```bash
curl http://127.0.0.1:8000/health
```

```bash
curl http://127.0.0.1:8000/scenarios
```

```bash
curl http://127.0.0.1:8000/scenario/3/optimize
```

```bash
curl -X POST http://127.0.0.1:8000/optimize \
  -H "Content-Type: application/json" \
  -d '{
    "horizon": {
      "solar_kwh": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "load_kwh": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "price_import_eur_per_kwh": [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1]
    },
    "step_kwh": 0.5
  }'
```

## Error shape

All bad requests return the same shape:

```json
{
  "detail": ["message"]
}
```

## Smoke tests

```bash
python -m unittest discover -s tests -v
```
