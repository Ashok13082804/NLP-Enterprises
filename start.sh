#!/usr/bin/env bash

set -e

echo "==================================================="
echo "🚀 NLPVerse — Universal NLP & LLM Platform Launcher"
echo "325 Sub-Website Modules | Local Ollama | FastAPI | React"
echo "==================================================="
echo ""

# 1. Check & Setup Ollama AI Engine
echo "[1/3] Checking Ollama AI setup..."
if ! command -v ollama &> /dev/null; then
    echo "⚠️  Ollama not found. Installing Ollama..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        if command -v brew &> /dev/null; then
            brew install ollama
        else
            curl -fsSL https://ollama.ai/install.sh | sh
        fi
    else
        curl -fsSL https://ollama.ai/install.sh | sh
    fi
fi

if command -v ollama &> /dev/null; then
    echo "✅ Ollama ready. Ensuring Ollama daemon is running & pulling llama3..."
    pgrep -x "ollama" > /dev/null || (ollama serve > /dev/null 2>&1 &)
    sleep 3
    ollama pull llama3 || true
fi

# 2. Setup & Start Backend
echo ""
echo "[2/3] Setting up Python Backend..."
cd backend
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi
source venv/bin/activate
echo "Installing backend dependencies..."
pip install --upgrade pip
pip install fastapi "uvicorn[standard]" python-multipart sqlalchemy aiosqlite alembic "python-jose[cryptography]" "passlib[bcrypt]" python-dotenv pydantic pydantic-settings httpx aiohttp pillow pdfplumber loguru greenlet

echo "Starting FastAPI Backend server at http://localhost:8000 ..."
python main.py &
BACKEND_PID=$!
cd ..

# 3. Setup & Start Frontend
echo ""
echo "[3/3] Setting up React Frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

echo ""
echo "==================================================="
echo "✅ NLPVerse is live!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo "==================================================="
echo ""

if [[ "$OSTYPE" == "darwin"* ]]; then
    sleep 2
    open http://localhost:3000 || true
fi

npm run dev
