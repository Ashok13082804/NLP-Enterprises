import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Brain,
  Sparkles,
  Lock,
  Mail,
  User,
  ShieldCheck,
  Cpu,
  Boxes,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import useAuthStore from '@/store/authStore'
import api from '@/services/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const loginStore = useAuthStore((state) => state.login)

  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('demo@nlpverse.ai')
  const [password, setPassword] = useState('nlpverse2026')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isRegister) {
        const res = await api.register({
          email,
          password,
          full_name: fullName || 'NLP Specialist',
          role: 'specialist',
        })
        loginStore(res.access_token, {
          id: res.user_id,
          email: res.email,
          full_name: res.full_name,
          role: res.role,
        })
      } else {
        const formData = new FormData()
        formData.append('username', email)
        formData.append('password', password)

        const res = await api.login(formData)
        loginStore(res.access_token, {
          id: res.user_id,
          email: res.email,
          full_name: res.full_name,
          role: res.role,
        })
      }
      navigate('/')
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const fillDemoAccount = (demoEmail: string, name: string) => {
    setEmail(demoEmail)
    setPassword('nlpverse2026')
    setFullName(name)
  }

  return (
    <div className="min-h-screen bg-[#07070f] text-slate-200 flex items-center justify-center p-4 relative overflow-hidden bg-particles">
      {/* Glowing ambient background blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-center">
        {/* Left Side: Brand Highlights */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Universal AI & LLM Engine Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Unlock <span className="gradient-text">325 NLP Sub-Website</span> Modules
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
            Enterprise-grade Natural Language Processing suite powered by local Ollama AI models.
            Run Text Classification, Sentiment, Summarization, RAG, Legal, Healthcare, and Code NLP instantly with local privacy.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-3">
                <Boxes className="w-4 h-4 text-indigo-400" />
              </div>
              <h3 className="font-bold text-sm text-slate-100">325 Active Modules</h3>
              <p className="text-xs text-slate-400 mt-1">31 categories from Classification to RAG & Agents.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3">
                <Cpu className="w-4 h-4 text-purple-400" />
              </div>
              <h3 className="font-bold text-sm text-slate-100">Local Ollama AI</h3>
              <p className="text-xs text-slate-400 mt-1">Llama 3, Mistral, Gemma, DeepSeek R1 local inference.</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400 font-medium pt-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>JWT Authentication</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Pipeline Orchestrator</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Auto DDL & API Docs</span>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form Card */}
        <div className="lg:col-span-5">
          <div className="glass-card p-8 relative border border-white/[0.1] shadow-2xl">
            {/* Logo Badge */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="font-black text-2xl tracking-tight text-white">
                NLP<span className="text-indigo-400">Verse</span>
              </span>
            </div>

            {/* Auth Mode Toggle Tabs */}
            <div className="flex bg-white/[0.04] p-1 rounded-xl mb-6 border border-white/[0.06]">
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  !isRegister
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  isRegister
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium text-left">
                {error}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-4 text-left">
              {isRegister && (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Alex Rivera"
                      className="input-field pl-10"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="specialist@nlpverse.ai"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary py-3 mt-2 flex items-center justify-center gap-2 text-sm">
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isRegister ? 'Register Account' : 'Sign In to NLPVerse'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials Autofill */}
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 text-center">
                Quick Demo Presets
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('admin@nlpverse.ai', 'Platform Administrator')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-xl text-slate-300 transition-all text-left"
                >
                  <span className="block font-bold text-white">Admin User</span>
                  <span className="text-[10px] text-slate-400">admin@nlpverse.ai</span>
                </button>

                <button
                  type="button"
                  onClick={() => fillDemoAccount('nlp@nlpverse.ai', 'NLP Researcher')}
                  className="px-2.5 py-1.5 text-[11px] font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-xl text-slate-300 transition-all text-left"
                >
                  <span className="block font-bold text-white">NLP Engineer</span>
                  <span className="text-[10px] text-slate-400">nlp@nlpverse.ai</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
