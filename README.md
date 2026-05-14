tf# Digital Legacy App — Django Backend API

**Group 16 | Computer Engineering | Ahmadu Bello University, Zaria**

---

## Prerequisites — Install These First

| Tool | Version | Download |
|------|---------|----------|
| Python | ≥ 3.12 | https://python.org/downloads |
| pip | Latest | Comes with Python |
| Docker Desktop | Latest | https://docker.com/products/docker-desktop |
| Git | Latest | https://git-scm.com |
| VS Code | Latest | https://code.visualstudio.com |

### Recommended VS Code Extensions
Press `Ctrl+Shift+X` and install:
- `Python` (Microsoft)
- `Pylance`
- `Django` (Baptiste Darthenay)
- `Thunder Client` (API testing)
- `Docker`
- `GitLens`

---

## Quick Start (6 Steps)

### Step 1 — Get the project
```bash
git clone https://github.com/your-repo/digital-legacy-api.git
cd digital-legacy-django
```

### Step 2 — Create and activate a virtual environment
```bash
# Create virtual environment
python -m venv venv

# Activate it:
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# You should see (venv) in your terminal prompt
```

### Step 3 — Install all dependencies
```bash
pip install -r requirements.txt
```

### Step 4 — Set up environment variables
```bash
# Copy the template
cp .env.example .env

# Generate a secure SECRET_KEY:
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
# Copy the output into .env as SECRET_KEY=...

# Generate ENCRYPTION_KEY:
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Copy the output into .env as ENCRYPTION_KEY=...
```

### Step 5 — Start PostgreSQL and Redis with Docker
```bash
# Start only the database services (not the full app stack)
docker compose up postgres redis -d

# Check they are healthy
docker compose ps
```

### Step 6 — Run migrations and start the server
```bash
# Create all database tables
python manage.py migrate

# Create a superuser for the admin panel (optional)
python manage.py createsuperuser

# Start the development server
python manage.py runserver
```

Visit: http://localhost:8000/health/

---

## Frontend Dashboard (React)

### Step 1 — Install dependencies
```bash
cd frontend
npm install
```

### Step 2 — Start the development server
```bash
npm run dev
```

The dashboard will be available at: **http://localhost:5173/** (or 5174).

---

You should see:
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "digital-legacy-api",
    "version": "v1"
  }
}
```

---

## Project Structure

```
digital-legacy-django/
├── .github/
│   └── workflows/
│       └── ci.yml              ← GitHub Actions CI (lint, test, security)
├── apps/
│   ├── authentication/         ← Sprint 2: Register, login, MFA, JWT
│   │   └── models.py           ← Custom User, OtpVerification, LoginAttempt
│   ├── vault/                  ← Sprint 3: Encrypted file/memory storage
│   ├── dms/                    ← Sprint 4: Dead Man's Switch logic + Celery
│   ├── beneficiary/            ← Sprint 5: Heir management
│   ├── notifications/          ← Sprint 6: Email/SMS/Push
│   └── audit/                  ← Immutable audit log
├── config/
│   ├── settings.py             ← All Django + security settings
│   ├── urls.py                 ← Root URL configuration
│   ├── celery.py               ← Background task configuration
│   └── wsgi.py                 ← Production server entry point
├── core/
│   ├── middleware/
│   │   ├── request_id.py       ← X-Request-Id injection + request logging
│   │   ├── audit.py            ← Audit trail for mutating requests
│   │   └── security_headers.py ← Extra security headers
│   ├── utils/
│   │   ├── renderers.py        ← Standard {success, data} API envelope
│   │   ├── validators.py       ← Strong password validator
│   │   └── pagination.py       ← Standard paginated responses
│   ├── exceptions/
│   │   └── handlers.py         ← Global error handler + AppException classes
│   └── views.py                ← Health check view
├── tests/
│   ├── unit/
│   │   └── test_health.py      ← Health check + middleware + validator tests
│   ├── integration/            ← DB-backed tests (Sprint 2+)
│   ├── security/               ← OWASP-based security tests
│   └── performance/            ← Locust load test scripts
├── conftest.py                 ← Shared pytest fixtures
├── pytest.ini                  ← Test config + 80% coverage threshold
├── manage.py                   ← Django management commands
├── Dockerfile                  ← Multi-stage build
├── docker-compose.yml          ← Full local dev stack
├── requirements.txt            ← All Python dependencies
├── .env.example                ← Environment variable template
└── README.md
```

---

## Available Commands

| Command | What it does |
|---------|-------------|
| `python manage.py runserver` | Start dev server on port 8000 |
| `python manage.py migrate` | Apply database migrations |
| `python manage.py makemigrations` | Generate migrations from model changes |
| `python manage.py createsuperuser` | Create admin account |
| `python manage.py shell` | Open Django interactive shell |
| `pytest` | Run all tests with coverage |
| `pytest tests/unit/ -v` | Unit tests only |
| `pytest tests/integration/ -v` | Integration tests only |
| `black apps/ core/` | Format all code |
| `isort apps/ core/` | Fix import ordering |
| `bandit -r apps/ core/` | Run SAST security scan |
| `safety check -r requirements.txt` | Check for vulnerable packages |
| `celery -A config.celery worker` | Start background task worker |

---

## API Endpoints (Sprints 1-5)

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/health/` | Health check | No |
| GET | `/api/docs/` | Swagger UI (dev only) | No |
| POST | `/api/v1/auth/login/` | User Login & JWT issuance | No |
| POST | `/api/v1/vault/upload/` | Upload encrypted asset | Yes |
| GET | `/api/v1/vault/items/` | List digital assets | Yes |
| GET | `/api/v1/dms/config/` | Retrieve DMS configuration | Yes |
| PATCH | `/api/v1/dms/config/` | Update DMS thresholds | Yes |
| POST | `/api/v1/dms/heartbeat/` | Send proof-of-life signal | Yes |
| POST | `/api/v1/dms/cancel/` | Cancel cooling-off period | Yes |
| GET | `/api/v1/beneficiaries/` | List beneficiaries | Yes |
| POST | `/api/v1/beneficiaries/` | Add new beneficiary | Yes |
| GET | `/api/v1/notifications/history/`| View sent notifications | Yes |

---

## Security Rules for All Developers

1. **Never commit `.env`** — It's in `.gitignore`. No exceptions.
2. **Never log `request.data` or `request.POST`** — may contain passwords
3. **Always use Django ORM / parameterised queries** — never raw SQL with user input
4. **Never use `DEBUG=True` in production** — enforced in deployment pipeline
5. **Run `safety check` before every PR** — fix any HIGH severity CVEs
6. **Run `bandit -r apps/` before every PR** — fix any HIGH severity findings
7. **UUID primary keys everywhere** — prevents ID enumeration attacks
8. **All custom exceptions extend `AppException`** — keeps error format consistent

---

## Git Workflow (GitFlow)

```bash
# Start a new feature
git checkout develop
git pull origin develop
git checkout -b feature/auth-registration

# Commit with conventional commits format
git commit -m "feat(auth): add user registration with email OTP"
git commit -m "test(auth): add unit tests for registration endpoint"
git commit -m "security(auth): add account lockout after 5 failed attempts"

# Push and open PR to develop
git push origin feature/auth-registration
```

---

---

## Troubleshooting & Common Issues

### ❌ 403 Forbidden on Login
By default, the `createsuperuser` command sets `is_email_verified=False`. You must manually verify your account via the shell:
```powershell
python manage.py shell -c "from apps.authentication.models import User; u = User.objects.get(email='your@email.com'); u.is_email_verified = True; u.save()"
```

### ❌ Fernet Key Error (ValueError)
The `ENCRYPTION_KEY` in `.env` must be a **base64-encoded 32-byte key**. If you see a Fernet error, generate a new one:
```powershell
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
```

### ❌ Celery Tasks Not Running (Windows)
Always run the worker with the `-P solo` pool on Windows:
```powershell
celery -A config.celery worker -P solo -l info
```

---

## What's Built (Sprints 1 - 8)

- ✅ **Sprint 1 & 2: Auth & User Security** 
  - Custom User model (UUID PK, MFA-ready) + JWT Auth with auto-rotation.
- ✅ **Sprint 3: Encrypted Vault**
  - Envelope encryption (AES-256-GCM) with per-file data keys.
- ✅ **Sprint 4: Dead Man's Switch**
  - Proof-of-life tracking, custom thresholds, and multi-stage warning status.
- ✅ **Sprint 5: Beneficiary Management**
  - Secure heir assignment with granular permissions.
- ✅ **Sprint 6 & 7: Dashboard & State Management**
  - Premium React + Vite frontend with glassmorphism UI.
  - Global state management via Zustand and Axios interceptors.
- ✅ **Sprint 8: Asset Release & Integration**
  - Automated asset distribution Celery tasks.
  - 13 E2E Integration tests covering the entire user lifecycle.
  - **Final Test Coverage: 82.45%**

## What's Next — Final Handover

- Production containerization (Docker Compose for Prod)
- Deployment documentation for AWS/Heroku

---

*Digital Legacy App — Group 16, ABU Zaria Computer Engineering*
#   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 #   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 
tf# Digital Legacy App — Django Backend API

**Group 16 | Computer Engineering | Ahmadu Bello University, Zaria**

---

## Prerequisites — Install These First

| Tool | Version | Download |
|------|---------|----------|
| Python | ≥ 3.12 | https://python.org/downloads |
| pip | Latest | Comes with Python |
| Docker Desktop | Latest | https://docker.com/products/docker-desktop |
| Git | Latest | https://git-scm.com |
| VS Code | Latest | https://code.visualstudio.com |

### Recommended VS Code Extensions
Press `Ctrl+Shift+X` and install:
- `Python` (Microsoft)
- `Pylance`
- `Django` (Baptiste Darthenay)
- `Thunder Client` (API testing)
- `Docker`
- `GitLens`

---

## Quick Start (6 Steps)

### Step 1 — Get the project
```bash
git clone https://github.com/your-repo/digital-legacy-api.git
cd digital-legacy-django
```

### Step 2 — Create and activate a virtual environment
```bash
# Create virtual environment
python -m venv venv

# Activate it:
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# You should see (venv) in your terminal prompt
```

### Step 3 — Install all dependencies
```bash
pip install -r requirements.txt
```

### Step 4 — Set up environment variables
```bash
# Copy the template
cp .env.example .env

# Generate a secure SECRET_KEY:
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
# Copy the output into .env as SECRET_KEY=...

# Generate ENCRYPTION_KEY:
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Copy the output into .env as ENCRYPTION_KEY=...
```

### Step 5 — Start PostgreSQL and Redis with Docker
```bash
# Start only the database services (not the full app stack)
docker compose up postgres redis -d

# Check they are healthy
docker compose ps
```

### Step 6 — Run migrations and start the server
```bash
# Create all database tables
python manage.py migrate

# Create a superuser for the admin panel (optional)
python manage.py createsuperuser

# Start the development server
python manage.py runserver
```

Visit: http://localhost:8000/health/

---

## Frontend Dashboard (React)

### Step 1 — Install dependencies
```bash
cd frontend
npm install
```

### Step 2 — Start the development server
```bash
npm run dev
```

The dashboard will be available at: **http://localhost:5173/** (or 5174).

---

You should see:
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "digital-legacy-api",
    "version": "v1"
  }
}
```

---

## Project Structure

```
digital-legacy-django/
├── .github/
│   └── workflows/
│       └── ci.yml              ← GitHub Actions CI (lint, test, security)
├── apps/
│   ├── authentication/         ← Sprint 2: Register, login, MFA, JWT
│   │   └── models.py           ← Custom User, OtpVerification, LoginAttempt
│   ├── vault/                  ← Sprint 3: Encrypted file/memory storage
│   ├── dms/                    ← Sprint 4: Dead Man's Switch logic + Celery
│   ├── beneficiary/            ← Sprint 5: Heir management
│   ├── notifications/          ← Sprint 6: Email/SMS/Push
│   └── audit/                  ← Immutable audit log
├── config/
│   ├── settings.py             ← All Django + security settings
│   ├── urls.py                 ← Root URL configuration
│   ├── celery.py               ← Background task configuration
│   └── wsgi.py                 ← Production server entry point
├── core/
│   ├── middleware/
│   │   ├── request_id.py       ← X-Request-Id injection + request logging
│   │   ├── audit.py            ← Audit trail for mutating requests
│   │   └── security_headers.py ← Extra security headers
│   ├── utils/
│   │   ├── renderers.py        ← Standard {success, data} API envelope
│   │   ├── validators.py       ← Strong password validator
│   │   └── pagination.py       ← Standard paginated responses
│   ├── exceptions/
│   │   └── handlers.py         ← Global error handler + AppException classes
│   └── views.py                ← Health check view
├── tests/
│   ├── unit/
│   │   └── test_health.py      ← Health check + middleware + validator tests
│   ├── integration/            ← DB-backed tests (Sprint 2+)
│   ├── security/               ← OWASP-based security tests
│   └── performance/            ← Locust load test scripts
├── conftest.py                 ← Shared pytest fixtures
├── pytest.ini                  ← Test config + 80% coverage threshold
├── manage.py                   ← Django management commands
├── Dockerfile                  ← Multi-stage build
├── docker-compose.yml          ← Full local dev stack
├── requirements.txt            ← All Python dependencies
├── .env.example                ← Environment variable template
└── README.md
```

---

## Available Commands

| Command | What it does |
|---------|-------------|
| `python manage.py runserver` | Start dev server on port 8000 |
| `python manage.py migrate` | Apply database migrations |
| `python manage.py makemigrations` | Generate migrations from model changes |
| `python manage.py createsuperuser` | Create admin account |
| `python manage.py shell` | Open Django interactive shell |
| `pytest` | Run all tests with coverage |
| `pytest tests/unit/ -v` | Unit tests only |
| `pytest tests/integration/ -v` | Integration tests only |
| `black apps/ core/` | Format all code |
| `isort apps/ core/` | Fix import ordering |
| `bandit -r apps/ core/` | Run SAST security scan |
| `safety check -r requirements.txt` | Check for vulnerable packages |
| `celery -A config.celery worker` | Start background task worker |

---

## API Endpoints (Sprints 1-5)

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/health/` | Health check | No |
| GET | `/api/docs/` | Swagger UI (dev only) | No |
| POST | `/api/v1/auth/login/` | User Login & JWT issuance | No |
| POST | `/api/v1/vault/upload/` | Upload encrypted asset | Yes |
| GET | `/api/v1/vault/items/` | List digital assets | Yes |
| GET | `/api/v1/dms/config/` | Retrieve DMS configuration | Yes |
| PATCH | `/api/v1/dms/config/` | Update DMS thresholds | Yes |
| POST | `/api/v1/dms/heartbeat/` | Send proof-of-life signal | Yes |
| POST | `/api/v1/dms/cancel/` | Cancel cooling-off period | Yes |
| GET | `/api/v1/beneficiaries/` | List beneficiaries | Yes |
| POST | `/api/v1/beneficiaries/` | Add new beneficiary | Yes |
| GET | `/api/v1/notifications/history/`| View sent notifications | Yes |

---

## Security Rules for All Developers

1. **Never commit `.env`** — It's in `.gitignore`. No exceptions.
2. **Never log `request.data` or `request.POST`** — may contain passwords
3. **Always use Django ORM / parameterised queries** — never raw SQL with user input
4. **Never use `DEBUG=True` in production** — enforced in deployment pipeline
5. **Run `safety check` before every PR** — fix any HIGH severity CVEs
6. **Run `bandit -r apps/` before every PR** — fix any HIGH severity findings
7. **UUID primary keys everywhere** — prevents ID enumeration attacks
8. **All custom exceptions extend `AppException`** — keeps error format consistent

---

## Git Workflow (GitFlow)

```bash
# Start a new feature
git checkout develop
git pull origin develop
git checkout -b feature/auth-registration

# Commit with conventional commits format
git commit -m "feat(auth): add user registration with email OTP"
git commit -m "test(auth): add unit tests for registration endpoint"
git commit -m "security(auth): add account lockout after 5 failed attempts"

# Push and open PR to develop
git push origin feature/auth-registration
```

---

---

## Troubleshooting & Common Issues

### ❌ 403 Forbidden on Login
By default, the `createsuperuser` command sets `is_email_verified=False`. You must manually verify your account via the shell:
```powershell
python manage.py shell -c "from apps.authentication.models import User; u = User.objects.get(email='your@email.com'); u.is_email_verified = True; u.save()"
```

### ❌ Fernet Key Error (ValueError)
The `ENCRYPTION_KEY` in `.env` must be a **base64-encoded 32-byte key**. If you see a Fernet error, generate a new one:
```powershell
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
```

### ❌ Celery Tasks Not Running (Windows)
Always run the worker with the `-P solo` pool on Windows:
```powershell
celery -A config.celery worker -P solo -l info
```

---

## What's Built (Sprints 1 - 8)

- ✅ **Sprint 1 & 2: Auth & User Security** 
  - Custom User model (UUID PK, MFA-ready) + JWT Auth with auto-rotation.
- ✅ **Sprint 3: Encrypted Vault**
  - Envelope encryption (AES-256-GCM) with per-file data keys.
- ✅ **Sprint 4: Dead Man's Switch**
  - Proof-of-life tracking, custom thresholds, and multi-stage warning status.
- ✅ **Sprint 5: Beneficiary Management**
  - Secure heir assignment with granular permissions.
- ✅ **Sprint 6 & 7: Dashboard & State Management**
  - Premium React + Vite frontend with glassmorphism UI.
  - Global state management via Zustand and Axios interceptors.
- ✅ **Sprint 8: Asset Release & Integration**
  - Automated asset distribution Celery tasks.
  - 13 E2E Integration tests covering the entire user lifecycle.
  - **Final Test Coverage: 82.45%**

## What's Next — Final Handover

- Production containerization (Docker Compose for Prod)
- Deployment documentation for AWS/Heroku

---

*Digital Legacy App — Group 16, ABU Zaria Computer Engineering*
#   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 #   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 #   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 #   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 #   d i g i t a l - l e g a c y - m o b i l e - a p p 
 
 