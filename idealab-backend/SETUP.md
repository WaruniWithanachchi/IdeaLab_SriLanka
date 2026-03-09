# IdeaLab Sri Lanka — Backend Setup Guide

## Prerequisites
- Python 3.11+
- PostgreSQL 15+
- Node.js 18+ (for frontend)

## Quick Start

### 1. Database Setup
```bash
psql -U postgres -f database_setup.sql
```

### 2. Backend Setup
```bash
cd idealab-backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your credentials
flask db init
flask db migrate -m "initial schema"
flask db upgrade
flask run
```

### 3. Frontend Setup
```bash
cd ideaforge
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local
npm start
```

## API Endpoints

| Module | Route | Method | Auth |
|--------|-------|--------|------|
| Auth | /api/auth/register | POST | No |
| Auth | /api/auth/login | POST | No |
| Auth | /api/auth/me | GET | JWT |
| Ideas (FR2) | /api/ideas/ | GET/POST | JWT |
| Ideas (FR2) | /api/ideas/:id | GET/PATCH/DELETE | JWT |
| Ideas (FR2) | /api/ideas/nlp-hint | POST | No |
| Evaluation (FR3) | /api/evaluate/run/:id | POST | JWT |
| Evaluation (FR3) | /api/evaluate/result/:id | GET | JWT |
| Planning (FR4) | /api/planning/generate/:id | POST | JWT |
| Planning (FR4) | /api/planning/export/:id/pdf | GET | JWT |
| Guidance (FR5) | /api/guidance/generate/:id | POST | JWT |
| Guidance (FR5) | /api/guidance/resources | GET | JWT |

## Architecture Notes

- **Authentication**: JWT (no Firebase — built-in with Flask-JWT-Extended)
- **NLP**: Assistive only — keyword extraction + industry classification
- **Evaluation**: Rule-based IF-THEN engine (Pandas/NumPy aggregation)
- **Document Generation**: Jinja2 + ReportLab (PDF) + python-docx (DOCX)
- **Database**: PostgreSQL with Flask-SQLAlchemy + Flask-Migrate
