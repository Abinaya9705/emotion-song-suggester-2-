import json
import logging
import os
from pathlib import Path
from typing import List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

try:
    import google.generativeai as genai
except ImportError as exc:  # pragma: no cover - surfaced during startup
    raise RuntimeError(
        "google-generativeai is required. Run `pip install -r backend/requirements.txt`."
    ) from exc

# ---------------------------------------------------------------------------
# Environment & configuration
# ---------------------------------------------------------------------------
ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")  # load repo-level secrets if present
load_dotenv(Path(__file__).resolve().parent / ".env")  # allow backend-specific overrides

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY not found. Define it in a .env file.")

RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "emotion": {"type": "string"},
        "justification": {"type": "string"},
        "songs": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "title": {"type": "string"},
                    "artist": {"type": "string"},
                    "youtubeSearchQuery": {"type": "string"},
                    "reason": {"type": "string"},
                },
                "required": ["title", "artist", "youtubeSearchQuery", "reason"],
            },
        },
    },
    "required": ["emotion", "justification", "songs"],
}

try:
    genai.configure(api_key=GEMINI_API_KEY)
    MODEL = genai.GenerativeModel(
        model_name="models/gemini-2.5-flash",
        generation_config=genai.GenerationConfig(
            temperature=0.8,
            response_mime_type="application/json",
            response_schema=RESPONSE_SCHEMA,
        ),
    )
except Exception as exc:  # pylint: disable=broad-except
    raise RuntimeError("Failed to initialize Gemini model. Check GEMINI_API_KEY.") from exc


logger = logging.getLogger("emotion-song-suggester")
logging.basicConfig(level=logging.INFO)

# ---------------------------------------------------------------------------
# FastAPI setup
# ---------------------------------------------------------------------------
app = FastAPI(title="Emotion Song Suggester API", version="1.0.0")

frontend_origins = os.getenv("FRONTEND_ORIGINS", "*")
allowed_origins = [origin.strip() for origin in frontend_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Song(BaseModel):
    title: str
    artist: str
    youtubeSearchQuery: str
    reason: str


class AnalysisResult(BaseModel):
    emotion: str
    justification: str
    songs: List[Song]


class AnalyzeRequest(BaseModel):
    image_base64: str = Field(..., alias="imageBase64")
    mime_type: str = Field(..., alias="mimeType")
    language: str
    decade: str

    model_config = {
        "populate_by_name": True,
        "json_schema_extra": {
            "example": {
                "imageBase64": "<base64>",
                "mimeType": "image/png",
                "language": "english",
                "decade": "any",
            }
        },
    }


def build_prompt(language: str, decade: str) -> str:
    prompt = (
        "Analyze the primary emotion of the person in this image.\n"
        "- First, identify the dominant emotion and provide a brief justification.\n"
        "- Then, based on that emotion, suggest 5 songs.\n"
        "- For each song, provide its title, artist, and a short reason it fits the mood.\n"
        "- CRITICAL: Instead of a direct YouTube URL, you MUST provide a concise YouTube search query in the 'youtubeSearchQuery' field.\n"
        "- Ensure the final response is JSON matching the provided schema."
    )

    if language != "any":
        prompt += f"\n- The songs should be in the {language} language."
    if decade != "any":
        prompt += f"\n- The songs should be from the {decade}."
    return prompt


@app.get("/health")
def health_check() -> dict:
    return {"status": "ok"}


@app.post("/analyze", response_model=AnalysisResult)
async def analyze_image(payload: AnalyzeRequest) -> AnalysisResult:
    prompt = build_prompt(payload.language, payload.decade)

    contents = [
        {
            "role": "user",
            "parts": [
                {"inline_data": {"mime_type": payload.mime_type, "data": payload.image_base64}},
                {"text": prompt},
            ],
        }
    ]

    try:
        response = await run_in_threadpool(MODEL.generate_content, contents)
    except Exception as exc:  # pylint: disable=broad-except
        logger.exception("Gemini API call failed")
        raise HTTPException(status_code=502, detail="Upstream AI service error") from exc

    if not response.text:
        logger.error("Gemini API returned no text response")
        raise HTTPException(status_code=502, detail="Empty response from AI service")

    json_payload = response.text.strip()
    # Safety guard: handle accidental code fences
    json_payload = json_payload.strip('`')

    try:
        parsed = json.loads(json_payload)
    except json.JSONDecodeError as exc:
        logger.error("Failed to decode AI response: %s", json_payload)
        raise HTTPException(status_code=502, detail="AI returned invalid JSON") from exc

    try:
        return AnalysisResult(**parsed)
    except Exception as exc:  # pylint: disable=broad-except
        logger.error("Parsed response did not match schema: %s", parsed)
        raise HTTPException(status_code=502, detail="AI response missing required fields") from exc
