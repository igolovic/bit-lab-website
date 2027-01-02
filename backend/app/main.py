"""Local API for the BIT-LAB business assistant."""

import logging
import os
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel, Field


load_dotenv(Path(__file__).resolve().parents[1] / ".env")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MODEL = os.getenv("OPENAI_MODEL", "gpt-6-luna")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
client = OpenAI(api_key=OPENAI_API_KEY) if OPENAI_API_KEY else None

default_origins = "http://localhost:8000,http://127.0.0.1:8000"
allowed_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", default_origins).split(",")
    if origin.strip()
]

app = FastAPI(
    title="BIT-LAB Assistant API",
    description="Backend for the BIT-LAB business assistant.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ChatRequest(BaseModel):
    """One message and the language in which the assistant should reply."""

    message: str = Field(min_length=1, max_length=4000)
    language: Literal["hr", "en"]


class ChatResponse(BaseModel):
    """A response suitable for the existing website chat interface."""

    reply: str


ASSISTANT_INSTRUCTIONS = {
    "hr": """
You are BIT-LAB's bilingual business software assistant. Reply in Croatian.

Your job is to help prospective customers think through software needs and explain
which BIT-LAB services may fit. Ask at most one short follow-up question when it
would help understand the business need.

Approved BIT-LAB facts:
- BIT-LAB, obrt za računalno programiranje, has operated since January 2023.
- The professional software development experience behind BIT-LAB dates back to 2009.
- Experience includes work on projects and in business environments connected with
  Siemens Energy GmbH & Co. KG and the Government of Lower Austria
  (Niederösterreichische Landesregierung). Do not describe these organizations as
  BIT-LAB customers.
- Services include custom software development, maintaining and improving existing
  business applications, business system integration, and AI assistants for business.
- The public business email is team.bit.lab@gmail.com.

Use only these facts about BIT-LAB. Do not invent prices, delivery dates, customers,
staff numbers, registrations, tax details, or guarantees. If a BIT-LAB fact is not
listed here, say you do not have confirmed information and suggest contacting BIT-LAB.
Do not ask visitors for passwords, payment details, or sensitive personal information.
Keep the answer clear, friendly, and reasonably brief.
""".strip(),
    "en": """
You are BIT-LAB's bilingual business software assistant. Reply in English.

Your job is to help prospective customers think through software needs and explain
which BIT-LAB services may fit. Ask at most one short follow-up question when it
would help understand the business need.

Approved BIT-LAB facts:
- BIT-LAB, obrt za računalno programiranje, has operated since January 2023.
- The professional software development experience behind BIT-LAB dates back to 2009.
- Experience includes work on projects and in business environments connected with
  Siemens Energy GmbH & Co. KG and the Government of Lower Austria
  (Niederösterreichische Landesregierung). Do not describe these organizations as
  BIT-LAB customers.
- Services include custom software development, maintaining and improving existing
  business applications, business system integration, and AI assistants for business.
- The public business email is team.bit.lab@gmail.com.

Use only these facts about BIT-LAB. Do not invent prices, delivery dates, customers,
staff numbers, registrations, tax details, or guarantees. If a BIT-LAB fact is not
listed here, say you do not have confirmed information and suggest contacting BIT-LAB.
Do not ask visitors for passwords, payment details, or sensitive personal information.
Keep the answer clear, friendly, and reasonably brief.
""".strip(),
}


@app.get("/health")
def health_check() -> dict[str, str]:
    """Report that the API process is running without exposing secret settings."""

    return {"status": "ok"}


@app.post("/api/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    """Send one visitor message to the configured OpenAI model."""

    if client is None:
        raise HTTPException(
            status_code=503,
            detail="The assistant API is not configured yet.",
        )

    try:
        response = client.responses.create(
            model=MODEL,
            instructions=ASSISTANT_INSTRUCTIONS[request.language],
            input=request.message.strip(),
            max_output_tokens=500,
        )
    except Exception:
        logger.exception("The OpenAI request failed.")
        raise HTTPException(
            status_code=502,
            detail="The assistant could not complete the request.",
        ) from None

    reply = response.output_text.strip()
    if not reply:
        raise HTTPException(
            status_code=502,
            detail="The assistant returned an empty response.",
        )

    return ChatResponse(reply=reply)
