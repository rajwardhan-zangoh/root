# Enterprise Hub — Fullstack Task 2

A full-stack web application built with **FastAPI** (backend) + **React/TypeScript** (frontend), backed by **PostgreSQL** and **MinIO** object storage, all orchestrated via **Docker Compose**.

## Project Structure

```
fullstack-task2/
├── backend/                        # Python FastAPI application
│   ├── app/
│   │   ├── main.py                 # FastAPI entry point
│   │   ├── api/                    # Route layer
│   │   │   ├── deps.py             # Shared dependencies (auth, db)
│   │   │   └── v1/
│   │   │       ├── api.py          # v1 router aggregation
│   │   │       └── routes/         # users.py, items.py, files.py
│   │   ├── core/                   # Config, security, db, minio
│   │   ├── db/                     # SQLAlchemy base & session
│   │   ├── models/                 # ORM models
│   │   ├── schemas/                # Pydantic schemas
│   │   ├── services/               # Business logic
│   │   ├── repositories/           # Data access layer
│   │   ├── tests/                  # pytest test suite
│   │   └── alembic/                # DB migrations
│   ├── Dockerfile
│   ├── docker-compose.backend.yml  # Backend-only compose
│   ├── requirements.txt
│   └── .env.example
├── frontend/                       # React + TypeScript + Vite
│   ├── public/
│   ├── src/
│   │   ├── app/                    # App shell, routes
│   │   ├── features/               # auth, item, file feature modules
│   │   ├── components/             # Shared UI & layout components
│   │   ├── stores/                 # Zustand global state
│   │   ├── hooks/                  # Shared custom hooks
│   │   ├── services/               # Axios apiClient
│   │   ├── types/                  # TypeScript type definitions
│   │   └── utils/                  # Shared utilities
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
├── nginx/
│   └── default.conf                # Nginx reverse-proxy config
├── docker-compose.yml              # Full stack compose
└── .env.example                    # Root environment template
```

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose v2
- (Optional, for local dev) Python 3.11+, Node.js 20+

## Quick Start

### 1. Clone and configure environment

```bash
git clone <repo-url>
cd fullstack-task2
cp .env.example .env
# Edit .env as needed
```

### 2. Start all services

```bash
docker-compose up --build
```

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:8080        |
| Backend API | http://localhost:8005     |
| API Docs | http://localhost:8005/docs   |
| MinIO Console | http://localhost:9001   |

### 3. Backend only (for API development)

```bash
docker-compose -f backend/docker-compose.backend.yml up --build
```

## Development

### Backend

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
# Run locally (requires .env or environment variables)
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev   # http://localhost:5173
```

### Running Tests

```bash
# Backend tests (inside the backend container or local venv)
cd backend
pytest app/tests/
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | FastAPI, SQLAlchemy, Alembic, Python 3.11 |
| Frontend | React 19, TypeScript, Vite, TailwindCSS, Zustand |
| Database | PostgreSQL 15 |
| Object Storage | MinIO |
| Reverse Proxy | Nginx |
| Containerisation | Docker Compose |
