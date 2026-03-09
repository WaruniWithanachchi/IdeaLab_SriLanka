# IdeaLab Sri Lanka — Backend API

**Python Flask + PostgreSQL + Rule-Based Evaluation Engine**

---

## 🏗️ Architecture

```
idealab-backend/
├── app/
│   ├── models/
│   │   ├── user.py          # User + UserProfile (FR1)
│   │   └── idea.py          # BusinessIdea, FeasibilityEvaluation, VenturePlan
│   ├── routes/
│   │   ├── auth.py          # POST /api/auth/register|login|me
│   │   ├── users.py         # GET/PUT /api/users/profile|stats
│   │   ├── ideas.py         # CRUD /api/ideas/ (FR2)
│   │   ├── evaluation.py    # POST /api/evaluation/run/<id> (FR3)
│   │   ├── planning.py      # POST /api/planning/generate/<id> (FR4)
│   │   └── guidance.py      # GET /api/guidance/<id> (FR5)
│   └── services/
│       ├── nlp_service.py         # Assistive NLP (FR2)
│       ├── evaluation_engine.py   # Rule-based engine (FR3) ← CORE
│       ├── planning_service.py    # Jinja2 plan generator (FR4)
│       └── guidance_service.py    # Rule-to-text explainability (FR5)
├── config/settings.py
├── database_setup.sql
├── requirements.txt
├── run.py
└── tests/
    └── test_evaluation_engine.py
```

---

## ⚙️ Setup

### 1. PostgreSQL
```bash
# Install PostgreSQL then:
psql -U postgres -f database_setup.sql
```

### 2. Python Environment
```bash
cd idealab-backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Environment Variables
```bash
cp .env.example .env
# Edit .env with your values
```

### 4. Database Migrations
```bash
flask db init
flask db migrate -m "initial schema"
flask db upgrade
flask seed-db        # Creates demo user
```

### 5. Run
```bash
flask run            # Development: http://localhost:5000
gunicorn run:app     # Production
```

---

## 🔑 Authentication

JWT-based (no Firebase needed — all auth is handled locally).

```http
POST /api/auth/register   { name, email, password }
POST /api/auth/login      { email, password }
GET  /api/auth/me         Authorization: Bearer <token>
```

Demo credentials: `demo@idealab.lk` / `demo1234`

---

## 📊 Core API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register entrepreneur |
| POST | `/api/auth/login` | Login + get JWT |
| GET  | `/api/users/profile` | Get user profile |
| PUT  | `/api/users/profile` | Update profile |
| GET  | `/api/users/stats` | Dashboard statistics |
| GET  | `/api/ideas/` | List all ideas |
| POST | `/api/ideas/` | Submit idea (NLP runs here) |
| PUT  | `/api/ideas/<id>` | Update idea |
| POST | `/api/evaluation/run/<id>` | Run feasibility evaluation |
| GET  | `/api/evaluation/<id>` | Get evaluation results |
| POST | `/api/planning/generate/<id>` | Generate venture plan |
| GET  | `/api/planning/export/<id>/pdf` | Download PDF |
| GET  | `/api/planning/export/<id>/docx` | Download DOCX |
| GET  | `/api/guidance/<id>` | Get guidance package |

---

## 🧠 Evaluation Engine — Academic Design

The core evaluation uses **Rule-Based Logic** only:

```python
# Example rule (Market Feasibility):
# R1. Primary market defined → +25 points
if idea.primary_market and len(idea.primary_market) > 10:
    score += 25
    notes.append("Primary target market clearly defined")
```

**5 Dimensions × Weighted Average:**
| Dimension | Weight | Rationale |
|-----------|--------|-----------|
| Market Feasibility | 30% | Most critical for viability |
| Financial Feasibility | 25% | Revenue sustainability |
| Technical Feasibility | 20% | Implementation risk |
| Operational Feasibility | 15% | Execution capability |
| Team & Skills Fit | 10% | Human capital readiness |

**Verdict thresholds:**
- ≥ 85: Highly Viable
- ≥ 70: Viable
- ≥ 50: Needs Work
- < 50: Not Viable

---

## 🌐 NLP — Assistive Only

NLP is used ONLY for:
1. **Industry classification** — keyword-count matching, user choice always preserved
2. **Keyword extraction** — frequency-based, no neural models

> "NLP is supportive, not authoritative — maintaining explainability 
> and avoiding black-box evaluation."

---

## 🧪 Tests
```bash
pytest tests/ -v
```

---

## 📋 No Firebase Required

Authentication is handled entirely by:
- **Flask-JWT-Extended** (JWT tokens)
- **Flask-Bcrypt** (password hashing)
- **PostgreSQL** (user storage)

This keeps all data on-premise and avoids third-party auth dependencies.
