"""FastAPI application exposing SolarPilot Core over HTTP."""

from __future__ import annotations

from typing import List

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from solarpilot_core import get_scenario, optimize_day

from app.mapping import plan_to_response, request_to_inputs, scenario_summaries
from app.schemas import ErrorResponse, HealthResponse, OptimizeRequest, PlanResponse, ScenarioSummary


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""

    application = FastAPI(title="SolarPilot API", version="0.1.0")
    application.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @application.exception_handler(RequestValidationError)
    async def handle_request_validation_error(request, exc: RequestValidationError) -> JSONResponse:
        return bad_request(_format_validation_errors(exc))

    @application.get("/health", response_model=HealthResponse)
    async def health() -> HealthResponse:
        return HealthResponse(ok=True)

    @application.get("/scenarios", response_model=List[ScenarioSummary])
    async def scenarios() -> List[ScenarioSummary]:
        return scenario_summaries()

    @application.get(
        "/scenario/{scenario_id}/optimize",
        response_model=PlanResponse,
        responses={400: {"model": ErrorResponse}},
    )
    async def optimize_scenario(scenario_id: int):
        try:
            return plan_to_response(optimize_day(get_scenario(scenario_id)))
        except ValueError as exc:
            return bad_request([str(exc)])

    @application.post(
        "/optimize",
        response_model=PlanResponse,
        responses={400: {"model": ErrorResponse}},
    )
    async def optimize(payload: OptimizeRequest):
        try:
            return plan_to_response(optimize_day(request_to_inputs(payload)))
        except ValueError as exc:
            return bad_request([str(exc)])

    return application


def bad_request(messages: List[str]) -> JSONResponse:
    """Return a normalized JSON 400 response."""

    return JSONResponse(status_code=400, content={"detail": list(messages)})


def _format_validation_errors(exc: RequestValidationError) -> List[str]:
    """Flatten FastAPI validation errors into a stable list of strings."""

    messages = []
    for error in exc.errors():
        location = ".".join(str(part) for part in error.get("loc", ()))
        message = error.get("msg", "invalid request")
        if location:
            messages.append("%s: %s" % (location, message))
        else:
            messages.append(message)
    return messages or ["invalid request"]


app = create_app()

