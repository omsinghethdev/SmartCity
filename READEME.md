# SmartCity — Civic Issue Reporting Platform

A platform where citizens can report civic issues like potholes, broken streetlights, garbage overflow, and water leaks with photo evidence and location. Admins can view, manage, and resolve these issues through a dashboard.

## Features
- Citizen reporting with map-based location picker and photo upload
- Automatic duplicate detection for nearby similar reports
- Admin dashboard with issue lifecycle management (open → in progress → resolved)
- Department-wise routing and analytics
- Bilingual support (English + Hindi)

## Tech Stack
- **Backend:** FastAPI, SQLAlchemy, Alembic, PostgreSQL
- **Frontend:** React, Vite

## Getting Started

### Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # set DATABASE_URL and JWT_SECRET_KEY
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

Create an admin user:
```bash
python -m scripts.create_admin admin@city.gov <password>
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Backend runs on `http://localhost:8000`, frontend on `http://localhost:5173`.

## Team
