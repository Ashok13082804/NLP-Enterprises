# 🚀 NLPVerse — Universal NLP & LLM Platform

> 325 Sub-Website Modules | Local Ollama AI | FastAPI Backend | React Frontend

---

## 📋 Prerequisites

- **Python 3.10+**
- **Node.js 18+** & npm
- **Git**

---

## 🤖 Ollama Setup (Required for Local AI)

Ollama runs LLMs (like Llama 3) locally on your machine. Install it **before** launching the platform.

### 🍎 macOS

**Option 1 — Homebrew (recommended):**
```bash
brew install ollama
```

**Option 2 — Official installer script:**
```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

**Option 3 — Download the app:**
> Download from [https://ollama.ai/download](https://ollama.ai/download) and drag to Applications.

**After installing, pull the model:**
```bash
ollama serve &
ollama pull llama3
```

---

### 🪟 Windows

**Option 1 — Winget (recommended):**
```powershell
winget install Ollama.Ollama
```

**Option 2 — Download the installer:**
> Download from [https://ollama.ai/download](https://ollama.ai/download) and run the `.exe` installer.

**After installing, pull the model (PowerShell):**
```powershell
Start-Process ollama -ArgumentList "serve" -WindowStyle Hidden; Start-Sleep -Seconds 3; ollama pull llama3
```

---

## ⚡ Single-Line Launch Commands

These commands install all dependencies, start Ollama, launch the backend, and open the frontend — all in one go.

### 🍎 macOS / Linux (Terminal)

```bash
chmod +x start.sh && ./start.sh
```

### 🪟 Windows (PowerShell)

```powershell
.\start.bat
```

---

## 🛠️ Manual Setup (Step-by-Step)

If you prefer to run each part manually:

### 🍎 macOS

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (new terminal):**
```bash
cd frontend
npm install
npm run dev
```

---

### 🪟 Windows (PowerShell)

**Backend:**
```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (new terminal):**
```powershell
cd frontend
npm install
npm run dev
```

---

## 🌐 Access the Platform

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000         |
| Backend  | http://localhost:8000         |
| API Docs | http://localhost:8000/docs    |
