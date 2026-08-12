@echo off
TITLE NLPVerse — Universal NLP & LLM Platform Launcher
COLOR 0A

echo ===================================================
echo 🚀 NLPVerse — Universal NLP & LLM Platform Launcher
echo 325 Sub-Website Modules ^| Local Ollama ^| FastAPI ^| React
echo ===================================================
echo.

:: 1. Check Ollama Installation
echo [1/3] Checking Ollama AI setup...
where ollama >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚠️  Ollama is not detected in PATH.
    echo    Download Ollama from https://ollama.ai/download
    echo    Platform will run using smart domain fallback mode.
) else (
    echo ✅ Ollama detected! Starting Ollama background server and pulling llama3...
    start /b ollama serve >nul 2>&1
    timeout /t 3 >nul
    ollama pull llama3
)

:: 2. Setup & Start FastAPI Backend
echo.
echo [2/3] Setting up Python Backend...
cd backend
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
echo Installing Python dependencies...
pip install fastapi "uvicorn[standard]" python-multipart sqlalchemy aiosqlite alembic "python-jose[cryptography]" "passlib[bcrypt]" python-dotenv pydantic pydantic-settings httpx aiohttp pillow pdfplumber loguru greenlet
echo Starting FastAPI Backend server on http://localhost:8000 ...
start /b python main.py
cd ..

:: 3. Setup & Start Vite React Frontend
echo.
echo [3/3] Setting up React Frontend...
cd frontend
if not exist "node_modules" (
    echo Installing npm dependencies...
    call npm install
)
echo.
echo ===================================================
echo ✅ NLPVerse Launch complete!
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:8000
echo    API Docs: http://localhost:8000/docs
echo ===================================================
echo.

timeout /t 3 >nul
start http://localhost:3000
call npm run dev
