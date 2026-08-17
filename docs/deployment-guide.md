# Sarkar Setu — Deployment Guide

## Local Development

```bash
docker compose -f docker/docker-compose.yml up

Starts MongoDB, backend, and frontend together.
Production
Frontend: Deploy to Vercel (static build via npm run build)
Backend: Deploy to Render/Railway (Docker image via Dockerfile.backend)
Database: MongoDB Atlas
File Storage: Cloudinary (documents/images)
CI/CD
ci.yml — lint + build check on every PR
deploy.yml — auto-deploys frontend (Vercel) and triggers backend deploy (Render) on push to main


---

### 📄 File: `environment-setup.md`
```markdown
# Sarkar Setu — Local Environment Setup

## Prerequisites

- Node.js 20+
- Docker & Docker Compose (or a local MongoDB install)
- Cloudinary account (free tier) for document/image uploads
- OpenAI API key (Whisper + TTS) and Anthropic/OpenAI key (chat responses)

## Steps

1. Clone the repository
2. For `backend/`, `frontend/`, `database/`, `ai-assistant/`:
   ```bash
   cp .env.example .env


3. Fill in MongoDB URI, JWT secrets, Cloudinary credentials, AI API keys.
Start MongoDB:
docker compose -f docker/docker-compose.yml up mongodb


4. Seed the database:
cd backend
npm install
npm run seed


5. Start backend and frontend:
 cd backend && npm run dev
 cd frontend && npm run dev


6. Log in with seeded accounts:
Admin: admin@sarkarsetu.gov.in / Admin@12345
Citizen: manas.verma@example.com / Citizen@12345


---

### 📄 File: `README.md`
```markdown
# Sarkar Setu — Documentation Index

- `architecture.md` — system architecture overview
- `api-documentation.md` — REST API reference
- `database-schema.md` — data model reference
- `eligibility-rule-engine.md` — how rule-based eligibility works (core differentiator)
- `voice-assistant-flow.md` — voice AI pipeline end-to-end
- `deployment-guide.md` — Docker/CI-CD deployment
- `environment-setup.md` — local dev setup with seeded test accounts