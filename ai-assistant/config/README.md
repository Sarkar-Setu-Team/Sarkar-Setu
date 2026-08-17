# Sarkar Setu — AI Assistant Layer

Supporting-only AI module for scheme discovery and plain-language explanation of eligibility results.

## Critical Design Principle

**This module never determines eligibility.** All eligibility decisions come from
`backend/src/services/eligibilityEngine/` — a deterministic, rule-based evaluator. This module
only helps citizens discover relevant schemes and understand results in natural language
(Hindi or English), including via the voice assistant.

This separation is intentional: for a government-benefit platform, eligibility decisions must
be auditable and explainable by exact rule logic, not by an LLM's non-deterministic output.

## Structure

- `prompts/` — system and feature-specific prompt templates
- `services/` — discovery (scheme search + AI summary) and explanation (eligibility result → plain language)
- `config/model.config.ts` — AI provider/model settings

## Relationship to backend/

The production voice assistant pipeline actually runs from
`backend/src/services/voice-assistant/` (which includes speech-to-text and text-to-speech,
not just text generation). This standalone `ai-assistant/` folder mirrors the discovery/
explanation logic so it can be tested, evaluated, or deployed independently if the AI layer
is later split into its own microservice.