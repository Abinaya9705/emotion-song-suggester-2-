<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Emotion Song Suggester

The app analyzes the dominant emotion in a portrait and curates five mood-aligned songs. A FastAPI backend now proxies Google Gemini so your API key never leaves the server.

View your app in AI Studio: https://ai.studio/apps/drive/1zMXnHJx0PrNxFyqwzwJl7xbjWVguvXSz

## Prerequisites

- Node.js 18+
- Python 3.10+

## Environment Variables

1. Copy the template:

```powershell
Copy-Item .env.example .env
```

2. Edit `.env` and provide your Gemini key:

```
GEMINI_API_KEY=your-real-key
VITE_API_BASE_URL=/api
# Optional: override dev proxy target if needed
# VITE_BACKEND_URL=http://127.0.0.1:8000
# Optional when hosting: FRONTEND_ORIGINS=http://localhost:3000,https://your-domain.com
```

The FastAPI server loads `.env` automatically via `python-dotenv`, and the frontend uses `VITE_API_BASE_URL` for API calls.

## Run Locally

### Backend (FastAPI)

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/Activate.ps1
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

The server exposes `POST /analyze` and `GET /health`. Adjust `FRONTEND_ORIGINS` if you deploy the frontend elsewhere.

### Frontend (Vite + React)

In a new terminal (keep the backend running):

```powershell
npm install
npm run dev
```

Vite serves the UI at http://localhost:3000 and proxies `/api` to the backend. Run a production build with:

```powershell
npm run build
```

## Deploying

- Deploy the FastAPI service (e.g., on Azure App Service, Fly.io, Render) and provide `GEMINI_API_KEY` + `FRONTEND_ORIGINS`.
- Point the frontend to the deployed backend by setting `VITE_API_BASE_URL` (e.g., `https://api.example.com`).

## Tech Stack

- **Frontend:** React 19, Vite 6, TypeScript
- **Backend:** FastAPI, Google Gemini via `google-generativeai`
- **Runtime:** Node.js / Python
