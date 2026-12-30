# SpeakStep English — Setup Guide

Welcome to **SpeakStep English**, a responsive, Tamil-supported English-learning platform for school students, college students, professors/educators, and working professionals.

## Verified Curriculum Datasets

- **1,200 distinct topic lessons** (400 Beginner · 400 Intermediate · 400 Advanced) across **10 practical contexts** and **40 communication skills** (`public/data/lessons-*.json`).
- **5,686 distinct vocabulary words & useful phrases** across **8 domains** with Tamil meanings, pronunciation guides, examples, flashcards, and spaced revision (`public/data/vocabulary.json`).
- To regenerate and re-verify datasets anytime:
  ```bash
  node scripts/generateLessons.mjs
  node scripts/generateVocabulary.mjs
  ```

## 1. Install Dependencies

```bash
npm.cmd install
```

## 2. Configure the Server-Side AI Tutor (`POST /api/chat`)

Secret API keys stay **strictly on the backend server** (`server/index.js`). Never put keys in frontend `VITE_*` variables or browser storage.

1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Set **one** provider in `.env`:
   - **Google Gemini (Native API)**:
     ```env
     GEMINI_API_KEY=your_gemini_key
     GEMINI_MODEL=gemini-3.8-flash
     # Optional fallback during high-demand spikes:
     # GEMINI_FALLBACK_MODEL=your_alternate_model
     ```
   - **OpenAI-compatible (OpenAI, Groq, OpenRouter, or local Ollama)**:
     ```env
     AI_API_KEY=your_key
     AI_BASE_URL=https://api.openai.com/v1
     AI_MODEL=gpt-4o-mini
     ```
3. Restart the server.

> When no API key is configured or the provider is temporarily unavailable, SpeakStep English switches honestly to a **clearly labelled Local Practice Mode** — it never pretends scripted rule checks are live generative AI, and never invents grammar errors or claims to grade pronunciation from text.

## 3. Run Locally

### Development (Frontend + Backend with auto-reload)
```powershell
npm.cmd run dev:all
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001` (`POST /api/chat`, `GET /api/ai/status`, `GET /api/ai/models`)

### Production Build & Start
```powershell
npm.cmd run build
npm.cmd start
```
Open `http://localhost:3001` in Chrome, Edge, or Safari.
