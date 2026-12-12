# Backend Setup

This project uses **Python + FastAPI** for backend development, API handling, business logic, and AI/ML integration.

## Prerequisites

Make sure you have installed:

- Python 3.10 or higher
- pip
- Git
- A code editor (VS Code recommended)

Verify installation:

```bash
python --version
pip --version
git --version
```

## 1. Create Backend Project

Create the backend directory:

```bash
mkdir backend
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

## 2. Install Dependencies

Upgrade pip:

```bash
python -m pip install --upgrade pip
```

Install FastAPI and Uvicorn:

```bash
pip install "fastapi[standard]"
```

Install additional dependencies:

```bash
pip install pydantic-settings
pip install python-dotenv
pip install python-multipart
pip install google-genai
pip install supabase
```

Optional ML dependencies (install only if required):

```bash
pip install scikit-learn
pip install numpy pandas
```

For deep learning or pretrained models, install the required PyTorch and Transformers packages separately.

Save dependencies:

```bash
pip freeze > requirements.txt
```

## 3. Recommended Project Structure

```text
backend/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   │
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── ai.py
│   │   ├── users.py
│   │   └── records.py
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── ai_service.py
│   │   ├── database.py
│   │   └── model_service.py
│   │
│   ├── schemas/
│   │   └── __init__.py
│   │
│   └── models/
│       └── __init__.py
│
├── .env
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## 4. Environment Variables

Create a `.env` file in the backend root directory.

Example:

```env
# Application
APP_NAME=Hackathon Backend
DEBUG=True

# AI Configuration
GEMINI_API_KEY=your_gemini_api_key

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_or_publishable_key

# CORS
FRONTEND_URL=http://localhost:5173
```

Create a `.env.example` file with placeholder values for team members.

**Important:**
- Never commit `.env` to GitHub.
- Never expose API keys in frontend code.
- Use a backend-only secret for Gemini API access.
- Use the Supabase service-role key only on the backend when privileged operations are required. Never expose it to the frontend.

## 5. Create a Basic FastAPI Application

Create `app/main.py`:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Hackathon API",
    description="Backend API for the hackathon project",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Hackathon API is running!"
    }

@app.get("/api/health")
async def health_check():
    return {
        "success": True,
        "status": "healthy"
    }
```

## 6. Run the Development Server

From the `backend/` directory, with the virtual environment activated:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will run at:

```text
http://localhost:8000
```

## 7. API Documentation

FastAPI automatically generates interactive API documentation.

**Swagger UI:**

```text
http://localhost:8000/docs
```

**ReDoc:**

```text
http://localhost:8000/redoc
```

Use Swagger UI to test API endpoints directly from your browser.

## 8. Run the Backend Without Auto Reload

For a production-style local run:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 9. Update Dependencies

Whenever a new package is installed:

```bash
pip install package-name
```

Update `requirements.txt`:

```bash
pip freeze > requirements.txt
```

Other team members can install all dependencies using:

```bash
pip install -r requirements.txt
```

## 10. Git Ignore Configuration

Add the following to `.gitignore`:

```gitignore
# Virtual Environment
venv/
.venv/

# Environment Variables
.env
.env.*

!.env.example

# Python Cache
__pycache__/
*.py[cod]

# Testing and Coverage
.pytest_cache/
.coverage
htmlcov/

# IDE
.vscode/
.idea/
```

## Useful Documentation

- [Python](https://docs.python.org/3/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Uvicorn](https://www.uvicorn.org/)
- [Pydantic](https://docs.pydantic.dev/)
- [Google Gemini API](https://ai.google.dev/gemini-api/docs)
- [Supabase Python Client](https://supabase.com/docs/reference/python/introduction)
- [Scikit-learn](https://scikit-learn.org/stable/)

---

**Happy Building!**

Built for rapid backend development, API integration, and AI-powered application delivery.