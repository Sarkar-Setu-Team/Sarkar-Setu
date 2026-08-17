# MongoDB Collections Reference — Sarkar Setu

## users
Stores citizen + admin accounts. `profile` sub-document holds eligibility-relevant fields
(age, state, occupation, annualIncome, category etc.) — this is what the rule engine reads from.

## schemes
Government scheme records, with a `translations[]` array for Hindi/English content.

## eligibilityrules
One document per scheme. Holds `conditions[]` (field/operator/value triples) and `logic` (AND/OR).
This is the data the eligibility engine evaluates against a user's profile.

## documentrequirements
Documents needed per scheme, each marked `isMandatory` true/false.

## userdocuments
A citizen's uploaded documents. Stores `fileUrl` (Cloudinary secure URL) and `cloudinaryPublicId`
— **not** the file itself. `status` is `available | missing | expiring`.

## applications
Tracks a citizen's eligibility check result and (if applied) their application status per scheme.

## deadlines
Application deadlines tied to a scheme.

## renewals
Renewal due dates per citizen per scheme, with reminder scheduling state.

## notifications
In-app notifications (deadline alerts, renewal reminders, broadcasts).

## voicequerylogs
Logs of voice assistant queries — transcript, detected intent, response given. Used for
improving intent detection and reviewing usage patterns (not for eligibility decisions).

## auditlogs
Admin action history (who created/edited/deleted what, and when).

## languagecontents
Key-value translation store for UI strings not tied to scheme data specifically.

---

## Key Design Note

**Eligibility decisions are never stored as AI-generated text.** The `applications.status` field
is always set by `ruleEvaluator.ts` — a deterministic function, not an LLM call. This keeps the
platform auditable and trustworthy for a government-benefit context.