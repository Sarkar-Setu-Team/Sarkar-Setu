# Sarkar Setu — Backend (SIH 2026, Problem #53)

Node.js + Express + TypeScript REST API — rule-based eligibility engine, document readiness tracking, deadline/renewal management, and a voice-first AI assistant layer.

## Core Principle

The **eligibility engine is rule-based, not AI-based**. AI (voice assistant) only helps with scheme discovery and explaining results in plain language — it never determines final eligibility itself.

## Setup

1. `cp .env.example .env` and fill in values
2. `npm install`
3. `npm run dev`

## Structure

- `models/` — Mongoose schemas
- `services/eligibilityEngine/` — core rule evaluation logic
- `services/voice-assistant/` — speech-to-text, text-to-speech, intent parsing, AI discovery/explanation
- `services/documentStorage/` — Cloudinary upload for citizen documents/images
- `jobs/` — scheduled cron jobs (deadline alerts, renewal reminders, audit cleanup)
- `routes/`, `controllers/`, `middleware/`, `validators/` — standard REST API layers