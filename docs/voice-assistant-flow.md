# Sarkar Setu — Voice Assistant Flow

## End-to-End Pipeline

Citizen speaks
↓
Browser records audio (MediaRecorder API)
↓
Backend: Whisper API transcribes audio → text
↓
intentParserService.ts classifies intent
(scheme_discovery / eligibility_explanation / document_help / general)
↓
Routes to appropriate service:
Discovery → searches schemes DB → AI summarizes top matches
Explanation → fetches rule engine breakdown → AI explains in plain language
↓
Backend: TTS API converts response text → audio
↓
Client plays audio response + shows text transcript

## Fallback Path

If microphone access is unavailable or the citizen prefers typing, `ChatWindow.tsx` sends
the typed text directly to the same `/voice/query` endpoint via `textFallback`, skipping
the audio transcription step but using identical downstream logic.

## Language Support

Both Hindi and English are supported end-to-end — Whisper transcribes in the detected/specified
language, and the LLM is instructed to respond in the same language the citizen used.

