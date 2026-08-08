
bash
brew install ollama
ollama serve
ollama pull llama3
ollama pull llama3


bash backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000



bash frontend
cd frontend
npm install
npm run dev


### 🪟 Windows — Command Prompt / PowerShell

#### Step 1: Start Backend
cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# frontend
cmd
cd frontend
npm install
npm run dev
