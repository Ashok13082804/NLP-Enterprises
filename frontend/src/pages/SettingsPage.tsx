import { useState, useEffect } from 'react'
import {
  Settings,
  Cpu,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  RefreshCw,
  Terminal,
  Database,
  ShieldCheck,
  Globe,
} from 'lucide-react'
import api from '@/services/api'

export default function SettingsPage() {
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434')
  const [ollamaOnline, setOllamaOnline] = useState<boolean | null>(null)
  const [models, setModels] = useState<string[]>([])
  const [checking, setChecking] = useState(false)
  const [copiedCmd, setCopiedCmd] = useState(false)

  const checkConnection = async () => {
    setChecking(true)
    try {
      const res = await api.getOllamaStatus()
      setOllamaOnline(res.online)
      setModels(res.models || [])
    } catch (e) {
      setOllamaOnline(false)
      setModels([])
    } finally {
      setChecking(false)
    }
  }

  useEffect(() => {
    checkConnection()
  }, [])

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd)
    setCopiedCmd(true)
    setTimeout(() => setCopiedCmd(false), 2000)
  }

  return (
    <div className="space-y-8 animate-fade-up max-w-4xl mx-auto text-left">
      <div>
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-400" />
          <h1 className="text-2xl font-black text-white tracking-tight">Platform Settings & Ollama AI Engine</h1>
        </div>
        <p className="text-xs text-slate-400">
          Manage local Ollama server connectivity, model fleet, database parameters, and security tokens.
        </p>
      </div>

      {/* Ollama Connection Card */}
      <div className="glass-card p-6 border border-white/[0.08] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Local Ollama AI Server</h2>
              <p className="text-xs text-slate-400">Controls backend LLM inference engine</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1.5 border ${
                ollamaOnline
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              }`}
            >
              {ollamaOnline ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Connected ({models.length} Models)
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5 text-amber-400" /> Fallback Mode Active
                </>
              )}
            </span>

            <button
              onClick={checkConnection}
              disabled={checking}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 transition-all"
              title="Test Connection"
            >
              <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Ollama Server Base Endpoint</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={ollamaUrl}
                onChange={(e) => setOllamaUrl(e.target.value)}
                className="input-field max-w-md text-xs font-mono"
              />
              <button onClick={checkConnection} className="btn-primary text-xs py-2 px-4">
                Verify Connection
              </button>
            </div>
          </div>

          {/* Quick Setup Guide if Offline */}
          {!ollamaOnline && (
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>How to start local Ollama for zero-latency AI:</span>
              </div>
              <p className="text-xs text-slate-300">Run the following terminal commands on your Mac/Linux computer:</p>
              <div className="relative">
                <pre className="code-block text-xs text-emerald-300 p-3 pr-12">
                  curl -fsSL https://ollama.ai/install.sh | sh && ollama pull llama3 && ollama serve
                </pre>
                <button
                  onClick={() =>
                    copyCommand('curl -fsSL https://ollama.ai/install.sh | sh && ollama pull llama3 && ollama serve')
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-white/[0.1] hover:bg-white/[0.2] text-slate-300"
                >
                  {copiedCmd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Database & Security Info Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 border border-white/[0.08] space-y-3">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-sm text-white">Database Engine</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            SQLite / PostgreSQL database storing module execution history, prompt templates, and user access records.
          </p>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-xs font-mono text-emerald-300">
            status: online • auto_migrate: enabled
          </div>
        </div>

        <div className="glass-card p-6 border border-white/[0.08] space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-sm text-white">JWT Security & Token</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            HMAC-SHA256 authenticated API sessions with 24-hour expiration token policies.
          </p>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-xs font-mono text-indigo-300">
            algorithm: HS256 • auth_mode: Bearer Token
          </div>
        </div>
      </div>
    </div>
  )
}
