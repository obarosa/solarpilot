"""Smoke tests for SolarPilot API without extra test dependencies."""

from __future__ import annotations

import asyncio
import json
import unittest

from app.main import app


class SolarPilotAPISmokeTests(unittest.TestCase):
    """Smoke tests covering the public HTTP endpoints."""

    def test_health_endpoint(self) -> None:
        status_code, payload = _request("GET", "/health")
        self.assertEqual(status_code, 200)
        self.assertEqual(payload, {"ok": True})

    def test_scenarios_endpoint(self) -> None:
        status_code, payload = _request("GET", "/scenarios")
        self.assertEqual(status_code, 200)
        self.assertEqual([item["id"] for item in payload], [1, 2, 3])

    def test_scenario_optimize_endpoint(self) -> None:
        status_code, payload = _request("GET", "/scenario/3/optimize")
        self.assertEqual(status_code, 200)
        self.assertEqual(len(payload["hours"]), 24)
        self.assertIsInstance(payload["ev_target_met"], bool)
        self.assertIsInstance(payload["hours"][0]["reason"], str)

    def test_optimize_endpoint_accepts_valid_payload(self) -> None:
        payload = {
            "horizon": {
                "solar_kwh": [0.0] * 24,
                "load_kwh": [0.0] * 24,
                "price_import_eur_per_kwh": [0.10] * 24,
            },
            "step_kwh": 0.5,
        }
        status_code, body = _request("POST", "/optimize", payload)
        self.assertEqual(status_code, 200)
        self.assertEqual(len(body["hours"]), 24)

    def test_optimize_endpoint_rejects_invalid_payload(self) -> None:
        payload = {
            "horizon": {
                "solar_kwh": [0.0] * 24,
                "load_kwh": [0.0] * 23,
                "price_import_eur_per_kwh": [0.10] * 24,
            }
        }
        status_code, body = _request("POST", "/optimize", payload)
        self.assertEqual(status_code, 400)
        self.assertEqual(sorted(body.keys()), ["detail"])
        self.assertIsInstance(body["detail"], list)
        self.assertTrue(body["detail"])


def _request(method: str, path: str, payload=None):
    return asyncio.run(_asgi_request(method, path, payload))


async def _asgi_request(method: str, path: str, payload=None):
    body = b""
    headers = []
    if payload is not None:
        body = json.dumps(payload).encode("utf-8")
        headers = [
            (b"content-type", b"application/json"),
            (b"content-length", str(len(body)).encode("ascii")),
        ]

    scope = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": method,
        "scheme": "http",
        "path": path,
        "raw_path": path.encode("ascii"),
        "query_string": b"",
        "headers": headers,
        "client": ("127.0.0.1", 12345),
        "server": ("testserver", 80),
    }
    response = {"status": None, "body": bytearray()}
    sent = {"done": False}

    async def receive():
        if not sent["done"]:
            sent["done"] = True
            return {"type": "http.request", "body": body, "more_body": False}
        return {"type": "http.request", "body": b"", "more_body": False}

    async def send(message):
        if message["type"] == "http.response.start":
            response["status"] = message["status"]
        elif message["type"] == "http.response.body":
            response["body"].extend(message.get("body", b""))

    await app(scope, receive, send)
    payload = json.loads(response["body"].decode("utf-8"))
    return response["status"], payload


if __name__ == "__main__":
    unittest.main()

