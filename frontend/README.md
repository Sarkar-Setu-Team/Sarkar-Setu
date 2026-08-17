# Sarkar Setu — Frontend (SIH 2026, Problem #53)

React + TypeScript (Vite) web application. Single codebase serves both the citizen-facing platform and the role-protected admin portal (`/admin/*` routes).

## Design System

- **Colors:** Green (`#0F7A6B`) + white, with a subtle tricolor accent bar for a government-portal identity
- **Splash screen:** 5-second branded intro on first load per session
- **Languages:** Hindi + English, switchable anytime via navbar

## Onboarding Flow

Signup → Language Select → Profile Setup (3 steps) → Dashboard

This order matters — the eligibility rule engine reads directly from the citizen's profile,
so the dashboard has nothing meaningful to show until profile setup is complete.

## Setup

1. `cp .env.example .env`
2. `npm install`
3. `npm run dev` — runs on `http://localhost:5173`

## Structure

- `src/pages/citizen/` — dashboard, schemes, documents, deadlines, renewals, voice assistant
- `src/pages/admin/` — scheme management, eligibility rule builder, analytics
- `src/components/voice-assistant/` — voice-first AI (Web Speech API + backend Whisper/TTS)
- `src/components/admin/EligibilityRuleBuilder.tsx` — the core admin tool for configuring rule-based eligibility (not AI-based)