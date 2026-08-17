# Sarkar Setu — Eligibility Rule Engine

## Why Rule-Based, Not AI-Based

Government benefit eligibility must be deterministic, auditable, and explainable by exact
criteria — not a probabilistic AI judgment. The rule engine evaluates a citizen's profile
against admin-configured conditions using simple comparison operators.

## How It Works

Citizen Profile { age: 22, annualIncome: 250000, state: "UP" }
+
Scheme Rule { conditions: [...], logic: "AND" }
↓
ruleEvaluator.ts
↓
eligible | not_eligible | more_info_required

## Supported Operators

`equals`, `not_equals`, `greater_than`, `greater_than_equals`, `less_than`, `less_than_equals`, `in`, `not_in`

## Admin Configuration

Admins configure rules visually via the Eligibility Rule Builder (`/admin/schemes/:id/rules`),
which writes structured condition objects — no code changes needed to add or modify a scheme's
eligibility criteria.

## AI's Role (Explicitly Limited)

The voice/chat assistant explains **already-computed** results in plain language. It receives
the rule engine's breakdown (which conditions passed/failed) as context and is instructed never
to compute or override the actual decision.
