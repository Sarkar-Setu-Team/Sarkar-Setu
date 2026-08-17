# Sarkar Setu — System Architecture

## Overview

frontend/       → React + TypeScript (Vite) — citizen platform + role-protected admin routes
backend/        → Node.js + Express + TypeScript REST API
database/       → MongoDB seeders and scripts
ai-assistant/   → Supporting-only AI layer (discovery + explanation, never eligibility decisions)

## Data Flow

1. Client → Backend REST API (`/api/v1/*`)
2. Backend → MongoDB (schemes, users, applications, documents)
3. Document uploads → Cloudinary (files) + MongoDB (metadata/URL reference only)
4. Voice queries → Backend → Whisper (speech-to-text) → Intent parser → Rule engine or AI discovery/explanation → TTS (text-to-speech) → Client

## Key Design Decision: Rule Engine vs AI

The eligibility engine (`backend/src/services/eligibilityEngine/`) is **deterministic and rule-based** —
it evaluates a citizen's profile against admin-configured conditions using simple operators
(equals, greater_than, in, etc.), with no AI involvement. This is critical for a government-benefit
platform: eligibility must be auditable, explainable, and consistent.

AI (via the voice assistant) is strictly a supporting layer for discovery and explanation.
