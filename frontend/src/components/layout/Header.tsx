import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Brain,
  Search,
  Cpu,
  User as UserIcon,
  LogOut,
  Settings,
  BarChart3,
  Terminal,
  Activity,
  Sparkles,
  ChevronDown,
} from 'lucide-react'
import useAuthStore from '@/store/authStore'
import api from '@/services/api'

interface HeaderProps {
  onSearchFocus?: () => void
  searchQuery?: string
  setSearchQuery?: (q: string) => void
}

export default function Header({ searchQuery = '', setSearchQuery }: HeaderProps) {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [ollamaStatus, setOllamaStatus] = useState<{ online: boolean; modelsCount: number }>({
    online: false,
    modelsCount: 0,
  })
  const [showUserMenu, setShowUserMenu] = useState(false)

  useEffect(() => {
    async function checkOllama() {
      try {
        const status = await api.getOllamaStatus()
        setOllamaStatus({
          online: status.online,
          modelsCount: status.models?.length || 0,
        })
      } catch (err) {
        setOllamaStatus({ online: false, modelsCount: 0 })
      }
    }
    checkOllama()
    const interval = setInterval(checkOllama, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-[#08081a]/90 backdrop-blur-xl border-b border-white/[0.07] px-6 py-3 transition-all duration-200">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#0d0d1f] rounded-[11px] flex items-center justify-center">
              <Brain className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                NLP<span className="text-indigo-400">Verse</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                325 MODULES
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Enterprise AI & LLM Engine</p>
          </div>
        </div>

        {/* Center: Quick Search for 325 Modules */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery?.(e.target.value)
                if (window.location.pathname !== '/nlp') {
                  navigate('/nlp')
                }
              }}
              placeholder="Search across 325 NLP sub-website modules (e.g. Sentiment, Resume Parser, RAG, Legal)..."
              className="w-full bg-white/[0.04] hover:bg-white/[0.06] border border-white/[0.08] focus:border-indigo-500/50 focus:bg-white/[0.08] rounded-xl pl-10 pr-12 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-200"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-white/[0.06] border border-white/[0.1] rounded-md">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Actions & Engine Status */}
        <div className="flex items-center gap-3">
          {/* Ollama Live Engine Badge */}
          <div
            onClick={() => navigate('/settings')}
            className={`hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 ${
              ollamaStatus.online
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
            }`}
            title={ollamaStatus.online ? 'Local Ollama AI Connected' : 'Ollama not detected — running on smart fallback engine'}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                ollamaStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <Cpu className="w-3.5 h-3.5" />
            <span>{ollamaStatus.online ? `Ollama Active (${ollamaStatus.modelsCount} Models)` : 'Fallback Mode'}</span>
          </div>

          {/* Quick Analytics Nav */}
          <button
            onClick={() => navigate('/analytics')}
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-all"
            title="Platform Analytics"
          >
            <BarChart3 className="w-4 h-4" />
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 transition-all"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-semibold leading-none">{user?.full_name || 'Admin User'}</p>
                <p className="text-[10px] text-slate-400 capitalize">{user?.role || 'Engineer'}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#0d0d21] border border-white/[0.1] shadow-2xl p-1.5 z-50 animate-fade-up">
                <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                  <p className="text-xs font-bold text-white">{user?.full_name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                </div>

                <button
                  onClick={() => {
                    setShowUserMenu(false)
                    navigate('/settings')
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all"
                >
                  <Settings className="w-4 h-4 text-indigo-400" />
                  <span>Platform Settings</span>
                </button>

                <button
                  onClick={() => {
                    setShowUserMenu(false)
                    navigate('/analytics')
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all"
                >
                  <Activity className="w-4 h-4 text-purple-400" />
                  <span>Usage & Analytics</span>
                </button>

                <div className="my-1 border-t border-white/[0.06]" />

                <button
                  onClick={() => {
                    setShowUserMenu(false)
                    logout()
                    navigate('/login')
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
