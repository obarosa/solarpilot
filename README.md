# SolarPilot ⚡️

SolarPilot is a deterministic energy planning stack for homes with **solar**, a **home battery**, and optionally an **electric vehicle (EV)**.  
This monorepo includes:

- **Core** (Python): optimization engine + simulator (deterministic, testable)
- **API** (FastAPI): thin HTTP wrapper around the core
- **Landing** (Next.js): product site with a **live demo** calling the API

> **Status:** v0.1 (portfolio / MVP) — deterministic model, no auth, no DB, no real device integrations yet.

---

## What SolarPilot produces

Given hourly profiles (solar, load, prices) + optional battery/EV config, it outputs:

- A 24-hour **plan** (grid import/export, battery charge/discharge, EV charging)
- **KPIs**: total cost, self-consumption ratio, battery cycles estimate, EV target met
- **Explainability**: a closed-vocabulary hourly `reason` + aggregated explanation blocks

---

## Architecture

`packages/core` → `apps/api` → `apps/landing`

- **Core** computes the plan (`optimize_day`)
- **API** exposes endpoints like `/scenario/3/optimize`
- **Landing** calls the API with `fetch` and renders KPIs + the hourly table

---

## Repository structure

```text
solarpilot/
  apps/
    landing/      # Next.js landing + live demo UI
    api/          # FastAPI service exposing the core
  packages/
    core/         # Python deterministic optimization engine
  docs/
    screenshots/
  README.md
  LICENSE
  .gitignore