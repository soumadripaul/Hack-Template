# AI Hackathon Project

A full-stack AI-powered application built using **React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Python, FastAPI, and Supabase**.

This repository contains an independent frontend and backend, connected through REST APIs. The backend handles business logic, AI/ML processing, and database operations.

---

# Tech Stack

## Frontend

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Tailwind CSS | Styling |
| shadcn/ui | Reusable UI components |
| React Router | Client-side routing |
| TanStack Query | API state management |
| Axios | HTTP requests |
| React Hook Form | Form management |
| Zod | Form validation |
| Lucide React | Icons |

## Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| Uvicorn | ASGI server |
| Pydantic | Data validation |
| Pydantic Settings | Environment configuration |
| Google Gen AI SDK | Gemini API integration |
| Supabase Python SDK | Database operations |
| Scikit-learn | Machine learning (optional) |
| NumPy / Pandas | Data processing (optional) |

## Infrastructure

| Technology | Purpose |
|---|---|
| Supabase | PostgreSQL database and storage |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| GitHub | Version control and collaboration |

---

# Prerequisites

Install the following before starting:

- Node.js (LTS recommended)
- npm
- Python 3.10+
- pip
- Git
- VS Code or another code editor

Verify installations:

```bash
node -v
npm -v
python --version
pip --version
git --version
```

---

# Project Structure

```text
project-root/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   └── shared/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── lib/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── README.md
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── ai.py
│   │   │   ├── users.py
│   │   │   └── records.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── ai_service.py
│   │   │   ├── database.py
│   │   │   └── model_service.py
│   │   ├── schemas/
│   │   │   └── __init__.py
│   │   └── models/
│   │       └── __init__.py
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── requirements.txt
│   └── README.md
│
├── ml/
│   ├── preprocessing.py
│   ├── inference.py
│   └── model/
│
├── .gitignore
└── README.md
```

Note: The `ml/` directory is optional. Use it only when the project requires custom ML models. For API-based AI functionality, keep the AI implementation inside `backend/app/services/`.

---

# 1. Frontend Setup

## Step 1: Create React + Vite Project

From the project root:

```bash
npm create vite@latest frontend -- --template react-ts

cd frontend

npm install
```

## Step 2: Install Dependencies

```bash
npm install react-router-dom
npm install axios
npm install @tanstack/react-query
npm install react-hook-form zod
npm install @hookform/resolvers
npm install lucide-react
```

## Step 3: Install Tailwind CSS

```bash
npm install tailwindcss @tailwindcss/vite
```

Update `vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Add Tailwind to `src/index.css`:

```css
@import "tailwindcss";
```

## Step 4: Initialize shadcn/ui

```bash
npx shadcn@latest init
```

Install UI components as required:

```bash
npx shadcn@latest add button card input
npx shadcn@latest add dialog dropdown-menu
npx shadcn@latest add form table badge select
```

## Step 5: Configure Frontend Environment

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Create `frontend/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Important: Vite exposes variables prefixed with `VITE_` to browser code. Never store private API keys or secrets here.

## Step 6: Start Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Step 7: Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

# 2. Backend Setup

## Step 1: Create Backend Directory

From the project root:

```bash
mkdir backend
cd backend
```

## Step 2: Create Virtual Environment

```bash
python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

## Step 3: Install Dependencies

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

Optional ML dependencies:

```bash
pip install scikit-learn numpy pandas
```

Install PyTorch or Hugging Face Transformers separately only if your project requires them.

Save dependencies:

```bash
pip freeze > requirements.txt
```

## Step 4: Configure Backend Environment

Create `backend/.env`:

```env
APP_NAME=AI Hackathon API
DEBUG=True

GEMINI_API_KEY=your_gemini_api_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key

FRONTEND_URL=http://localhost:5173
```

Create `backend/.env.example` with the same variable names and placeholder values.

Important:
- Never commit `.env` files.
- Keep Gemini credentials on the backend.
- Never expose Supabase service-role keys to the frontend.
- Use the appropriate Supabase key and authorization model for your application.

## Step 5: Create FastAPI Application

Create `backend/app/main.py`:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Hackathon API",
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
        "message": "AI Hackathon API is running!"
    }

@app.get("/api/health")
async def health_check():
    return {
        "success": True,
        "status": "healthy"
    }
```

## Step 6: Run Backend

From the `backend/` directory:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend URL:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

Alternative documentation:

```text
http://localhost:8000/redoc
```

## Step 7: Update Dependencies

Whenever you install a new package:

```bash
pip install package-name
pip freeze > requirements.txt
```

Other developers can install the dependencies using:

```bash
pip install -r requirements.txt
```

---

# 3. Frontend and Backend Integration

The frontend communicates with the backend using REST APIs.

## Local Development URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |

## API Configuration

Create `frontend/src/services/api.ts`:

```typescript
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});
```

Example API request:

```typescript
import { api } from "./api";

export const analyzeData = async (input: string) => {
  const response = await api.post("/api/ai/analyze", {
    input,
  });

  return response.data;
};
```

Ensure that FastAPI CORS settings allow the frontend origin.

---

# 4. Running the Complete Project

You need two terminals to run the complete application.

### Terminal 1: Frontend

```bash
cd frontend
npm run dev
```

### Terminal 2: Backend

**Windows:**

```bash
cd backend
venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**macOS / Linux:**

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Both applications should now be running independently and communicating through the configured API.

---

# 5. Git and Environment Configuration

## Root `.gitignore`

Create a `.gitignore` file in the project root:

```gitignore
# Environment variables
.env
.env.*
!.env.example

# Node
node_modules/
dist/

# Python
__pycache__/
*.py[cod]
venv/
.venv/

# Testing
.pytest_cache/
.coverage
htmlcov/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

## Important Git Files

Commit these files:

- `package.json`
- `package-lock.json`
- `requirements.txt`
- `.env.example`
- Source code
- Configuration files

Never commit:

- `.env`
- `node_modules/`
- `venv/`
- Private API credentials
- Generated temporary files

---

# 6. Team Development Guidelines

1. Keep frontend and backend development independent.
2. Agree on API endpoints and JSON response structures before integration.
3. Use feature branches for separate tasks.
4. Commit changes frequently.
5. Keep dependencies documented.
6. Test API endpoints through Swagger UI.
7. Integrate frontend and backend early.
8. Avoid unnecessary libraries and architectural complexity.

---

# 7. Useful Documentation

### Frontend
- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/docs/
- Vite: https://vite.dev/guide/
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/docs
- React Router: https://reactrouter.com/
- TanStack Query: https://tanstack.com/query/latest

### Backend
- Python: https://docs.python.org/3/
- FastAPI: https://fastapi.tiangolo.com/
- Uvicorn: https://www.uvicorn.org/
- Pydantic: https://docs.pydantic.dev/

### AI and Database
- Gemini API: https://ai.google.dev/gemini-api/docs
- Supabase: https://supabase.com/docs
- Hugging Face: https://huggingface.co/docs
- Scikit-learn: https://scikit-learn.org/stable/

### Deployment
- Vercel: https://vercel.com/docs
- Render: https://render.com/docs

---

**Happy Building!**

Built for rapid development, efficient team collaboration, and AI-powered product delivery.