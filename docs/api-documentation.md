# Sarkar Setu — API Documentation

Base URL: `https://api.sarkarsetu.gov.in/api/v1` (example — actual deployment URL varies)

## Authentication

Authorization: Bearer <access_token>
## Core Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Create account |
| POST | `/auth/login` | Log in |
| GET | `/schemes` | List/search schemes |
| GET | `/eligibility/check/:schemeId` | Check eligibility for one scheme |
| GET | `/eligibility/check-all` | Check eligibility across all active schemes |
| POST | `/documents/upload` | Upload a document or photo |
| GET | `/documents/readiness/:schemeId` | Get document readiness % for a scheme |
| GET | `/deadlines/my-deadlines` | Upcoming deadlines for eligible schemes |
| GET | `/renewals` | Citizen's renewal records |
| POST | `/voice/query` | Submit voice or text query to AI assistant |
| GET | `/admin/dashboard-stats` | Admin dashboard summary (admin only) |

## Response Format

```json
{ "success": true, "message": "...", "data": {} }

---

### 📄 File: `database-schema.md`
```markdown
# Sarkar Setu — Database Schema Reference

See `database/schema-reference/collections.md` for the full collection-by-collection reference.

## Core Collections

- `users` — citizen + admin accounts, with `profile` sub-document (age, income, state, etc.)
- `schemes` — scheme records with Hindi/English translations
- `eligibilityrules` — conditions + logic (AND/OR) per scheme — the rule engine's data source
- `documentrequirements` — required documents per scheme
- `userdocuments` — citizen's uploaded documents (Cloudinary URL reference, not the file)
- `applications` — eligibility check results + application status per citizen per scheme
- `deadlines`, `renewals`, `notifications`, `voicequerylogs`, `auditlogs`, `languagecontents`