# TaskFlow Task Orchestrator 🌌

A production-ready, beautifully designed, and containerized **Fullstack Task Management Application**. This project demonstrates a modular architecture with a Python FastAPI backend and a React + TypeScript frontend, fully dockerized using Docker Compose with isolated networks and persistent volumes.

---

## 🏗️ Architecture Overview

The system consists of three main containerized microservices:

1.  **`db`**: PostgreSQL (v15) relational database backed by a persistent Docker volume (`postgres_data`).
2.  **`backend`**: FastAPI web framework running on Python 3.11 with SQLAlchemy ORM, Uvicorn server, and CORS integration. Automatically manages DB schemas.
3.  **`frontend`**: Single Page Application built on Vite, React 19, TypeScript, and Redux Toolkit. Built using Node and served with Nginx.

```
fullstack-project/
├── backend/                  # FastAPI Python Service
│   ├── app/                  # Application Modules
│   │   ├── main.py           # App factory
│   │   ├── api/              # API router and dependencies
│   │   ├── core/             # Database and Settings config
│   │   ├── models/           # SQLAlchemy DB Models
│   │   ├── schemas/          # Pydantic validation schemas
│   │   ├── services/         # Business logic layer
│   │   ├── crud/             # SQLAlchemy query executions
│   │   └── tests/            # Pytest suite
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                 # Vite + React + TS Frontend Service
│   ├── src/
│   │   ├── app/              # Router, Client, Store, App
│   │   ├── components/       # Custom visual components
│   │   ├── features/         # Redux state slices & hooks
│   │   ├── styles/           # Theme variables & global CSS
│   │   └── utils/            # Shared static properties
│   ├── Dockerfile
│   └── nginx.conf            # SPA routing fallback router
├── docker-compose.yml        # Multi-service container orchestrator
└── README.md                 # Documentation
```

---

## ⚡ Quick Start (Docker Compose)

To spin up the entire ecosystem in a single command, ensure you have **Docker** and **Docker Compose** installed, and run:

```bash
docker compose up --build
```

Once building completes, the services will be available at:

*   **Frontend Web Interface:** [http://localhost](http://localhost) (Served on port 80)
*   **FastAPI API Swagger Docs:** [http://localhost:8000/docs](http://localhost:8000/docs) (Served on port 8000)
*   **System Health Check:** [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)

---

## 🛠️ Local Development (Without Docker)

You can run individual modules locally outside of containers:

### 1. Backend Setup
Ensure you have Python 3.10+ installed:

```bash
cd backend
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run server (Uses SQLite fallback locally automatically)
uvicorn app.main:app --reload
```

### 2. Frontend Setup
Ensure you have Node.js 18+ installed:

```bash
cd frontend
# Install packages
npm install --legacy-peer-deps

# Start Vite dev server
npm run dev
```

The Vite dev server will spin up on [http://localhost:5173](http://localhost:5173).

---

## 🧪 Running Automated Tests

To test the backend API health system, activate your backend virtual env or run inside the directory:

```bash
cd backend
pytest
```

---

## ✨ Design Principles & Premium Styling

This project features custom **Vanilla CSS** detailing with modern styling frameworks:
*   **Glassmorphic Styling:** Floating card components using translucent HSL shadows, frosted backdrops, and active edge transitions.
*   **Micro-Animations:** Fluid transformations on input focuses, interactive task completion check animations, card list loading fades, and clean hover dynamics.
*   **Theme Control:** Local-storage backed dark/light selectors mapping dynamic custom colors smoothly.
