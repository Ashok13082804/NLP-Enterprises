# 🧠 NLPVerse — Universal NLP & LLM Platform

NLPVerse is an enterprise-grade AI platform featuring **325 specialized sub-website modules** across **31 domain categories**, powered by local Ollama AI models with zero data lock-in.

---

## ✅ Prerequisites

Make sure the following are installed before running the project:

| Tool | Version | Download |
| :--- | :--- | :--- |
| **Python** | 3.10+ | [python.org](https://www.python.org/downloads/) |
| **Node.js** | 18+ | [nodejs.org](https://nodejs.org/) |
| **npm** | 9+ | Included with Node.js |
| **Ollama** | Latest | [ollama.com](https://ollama.com/download) |

---

## 🤖 Ollama Setup (Local AI Engine)

Ollama runs AI models locally — no internet or API keys needed.

### 🍎 macOS
```bash
# Install Ollama
brew install ollama

# Start Ollama service
ollama serve

# Pull the default AI model (in a new terminal tab)
ollama pull llama3
```

### 🪟 Windows
```cmd
# Download and install Ollama from:
# https://ollama.com/download/windows

# After install, open CMD and pull the model:
ollama pull llama3
```

> ✅ Ollama runs at `http://localhost:11434` by default. Keep it running while using NLPVerse.

---

## ⚡ Single-Line Quick Start

### 🍎 macOS / Linux
```bash
chmod +x start.sh && ./start.sh
```

### 🪟 Windows (CMD / PowerShell)
```cmd
start.bat
```

> These scripts auto-install dependencies, start the backend, and launch the frontend.

---

## 🛠️ Manual Run (Step by Step)

### 🍎 macOS — Terminal

#### Step 1: Start Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Step 2: Start Frontend *(open a new terminal tab)*
```bash
cd frontend
npm install
npm run dev
```

---

### 🪟 Windows — Command Prompt / PowerShell

#### Step 1: Start Backend
```cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Step 2: Start Frontend *(open a new terminal window)*
```cmd
cd frontend
npm install
npm run dev
```

---

## 🔧 Environment Variables (.env)

The backend config file is located at `backend/.env`. It is pre-configured for local development — no changes needed to get started.

```env
# Application
APP_NAME=NLPVerse Universal NLP & LLM Platform
APP_VERSION=1.0.0
APP_ENV=development
DEBUG=true

# Database (SQLite — no setup needed)
DATABASE_URL=sqlite+aiosqlite:///./data/nlpverse.db

# Security
SECRET_KEY=nlpverse-secret-key-change-in-production-minimum-32-chars-required
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# Ollama AI Engine (Local — No Cloud APIs)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_DEFAULT_MODEL=llama3
OLLAMA_TIMEOUT=120

# File Uploads
UPLOAD_DIR=./uploads
MAX_UPLOAD_SIZE_MB=50

# CORS Origins
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# Rate Limiting
RATE_LIMIT_PER_MINUTE=120
```

> ⚠️ Change `SECRET_KEY` before deploying to production.

---

## 🌐 Platform URLs

| Service | Port | URL |
| :--- | :--- | :--- |
| **React Web App** | `3000` | [http://localhost:3000](http://localhost:3000) |
| **FastAPI REST API** | `8000` | [http://localhost:8000](http://localhost:8000) |
| **API Swagger Docs** | `8000` | [http://localhost:8000/docs](http://localhost:8000/docs) |
| **Ollama AI Engine** | `11434` | [http://localhost:11434](http://localhost:11434) |

---

## 🔑 Quick Demo Login Credentials

- **Email**: `admin@nlpverse.ai`
- **Password**: `nlpverse2026`

---

## 📂 Project Architecture

```
NLP Enterprises/
├── start.sh                  <-- Quick launcher for macOS / Linux
├── start.bat                 <-- Quick launcher for Windows
├── README.md                 <-- Documentation & Setup Guide
├── backend/
│   ├── main.py               <-- FastAPI Application Entrypoint
│   ├── requirements.txt      <-- Python dependencies
│   ├── .env                  <-- Environment configuration
│   └── app/
│       ├── ai/               <-- Local Ollama AI client & fallback generators
│       ├── api/routes/       <-- Auth, NLPVerse (325 modules), Dashboard routes
│       ├── core/             <-- Config, Database, JWT Security
│       └── models/           <-- SQLAlchemy Models
└── frontend/
    ├── package.json          <-- Node dependencies
    ├── vite.config.ts        <-- Vite Configuration
    └── src/
        ├── App.tsx           <-- Router & Auth Guards
        ├── index.css         <-- Dark Glassmorphism Design Tokens
        ├── components/       <-- Header, Sidebar, DashboardLayout
        ├── pages/            <-- LoginPage, DashboardHome, NLPPage, AnalyticsPage
        └── services/api.ts   <-- API Client Service
```
