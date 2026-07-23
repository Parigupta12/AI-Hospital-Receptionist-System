"""
FastAPI backend for the Hospital Receptionist prototype.
POST /submit accepts patient JSON and acknowledges receipt (simulated records system).
"""

from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


class SubmitPayload(BaseModel):
    patient_name: str = Field(..., description="Patient full name")
    patient_age: str = Field(..., description="Age as entered by patient")
    patient_query: str = Field(..., description="Symptoms / reason for visit")
    ward: str = Field(..., description="Assigned ward from rule-based triage")
    timestamp: str = Field(..., description="ISO timestamp from client")


app = FastAPI(
    title="Hospital Receptionist API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/submit")
def submit(body: SubmitPayload):
    # In production this would persist to EHR, queue a nurse, or call a real webhook.
    return {
        "ok": True,
        "message": "Patient intake recorded",
        "server_time": datetime.now(timezone.utc).isoformat(),
    }
