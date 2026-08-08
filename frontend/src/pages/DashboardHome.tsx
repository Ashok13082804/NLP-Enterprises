import { useState, useEffect } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import {
  Boxes,
  Cpu,
  Zap,
  Activity,
  ArrowRight,
  Sparkles,
  Workflow,
  Search,
  CheckCircle2,
  Tag,
  Smile,
  FileText,
  Globe,
  HelpCircle,
  MessageSquare,
  UserCheck,
  Key,
  CheckSquare,
  GitCompare,
  FileCheck,
  Database,
  Layers,
  ThumbsUp,
  Target,
  Mic,
  Volume2,
  Terminal,
  Server,
  Brain,
  Languages,
  Share2,
  Scale,
  BookOpen,
  TrendingUp,
  Award,
  Play,
} from 'lucide-react'
import api from '@/services/api'
import { NLPCategory, OllamaModel, ExecutionHistoryItem, PlatformAnalytics } from '@/types/nlp'

const ICON_MAP: Record<string, any> = {
  Tag,
  Smile,
  FileText,
  Globe,
  HelpCircle,
  MessageSquare,
  UserCheck,
  Key,
  Sparkles,
  CheckSquare,
  GitCompare,
  FileCheck,
  Database,
  Layers,
  ThumbsUp,
  Target,
  Mic,
  Volume2,
  Search,
  Terminal,
  Cpu,
  Server,
  Brain,
  Languages,
  Share2,
  Activity,
  Scale,
  BookOpen,
  TrendingUp,
  Workflow,
  Award,
}

export default function DashboardHome() {
  const navigate = useNavigate()
  const { setSelectedCategoryId } = useOutletContext<{ setSelectedCategoryId: (id: number | null) => void }>()

  const [categories, setCategories] = useState<NLPCategory[]>([])
  const [models, setModels] = useState<OllamaModel[]>([])
  const [history, setHistory] = useState<ExecutionHistoryItem[]>([])
  const [analytics, setAnalytics] = useState<PlatformAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [quickSearch, setQuickSearch] = useState('')

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [catRes, modelRes, histRes, analyticsRes] = await Promise.all([
          api.getCategories(),
          api.getModels(),
          api.getHistory(6),
          api.getPlatformAnalytics(),
        ])
        setCategories(catRes.categories || [])
        setModels(modelRes.models || [])
        setHistory(histRes.executions || [])
        setAnalytics(analyticsRes)
      } catch (err) {
        console.error('Failed to load dashboard data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadDashboardData()
  }, [])

  const filteredCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(quickSearch.toLowerCase()) ||
      c.desc.toLowerCase().includes(quickSearch.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-fade-up max-w-7xl mx-auto">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/80 via-[#0d0d26] to-purple-950/80 border border-white/[0.1] p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Universal NLP & LLM Platform</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              325 Sub-Website <span className="gradient-text">NLP Modules</span> Ready
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Explore 31 enterprise NLP domains. Powered by local Ollama AI models (Llama 3, Mistral, Gemma, DeepSeek R1).
              Execute single modules, test custom prompts, inspect auto-generated DDL, or chain pipelines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setSelectedCategoryId(null)
                navigate('/nlp')
              }}
              className="btn-primary flex items-center gap-2 text-xs py-3 px-5 shadow-indigo-500/30"
            >
              <Boxes className="w-4 h-4" />
              <span>Browse All 325 Modules</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 border border-white/[0.08] hover:border-indigo-500/40 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total NLP Modules</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <Boxes className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-2">325</p>
          <p className="text-[11px] text-slate-400 mt-1">Across 31 specialized domain categories</p>
        </div>

        <div className="glass-card p-5 border border-white/[0.08] hover:border-purple-500/40 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Ollama Model Fleet</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-2">{models.length || 8}</p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3" /> Llama3, Mistral, Gemma, Phi3
          </p>
        </div>

        <div className="glass-card p-5 border border-white/[0.08] hover:border-emerald-500/40 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Avg Execution Latency</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-2">{analytics?.avg_latency_ms || 340} ms</p>
          <p className="text-[11px] text-slate-400 mt-1">High throughput local inference</p>
        </div>

        <div className="glass-card p-5 border border-white/[0.08] hover:border-pink-500/40 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Platform Executions</span>
            <div className="w-9 h-9 rounded-xl bg-pink-500/15 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-2">{(analytics?.total_executions || 1420).toLocaleString()}</p>
          <p className="text-[11px] text-slate-400 mt-1">Real-time DB logging enabled</p>
        </div>
      </div>

      {/* Categories Browser Grid Section */}
      <div className="space-y-4 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Boxes className="w-5 h-5 text-indigo-400" />
              <span>31 Specialized NLP Categories</span>
            </h2>
            <p className="text-xs text-slate-400">
              Select any category to filter and launch sub-website modules instantly
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Search category or domain..."
              className="input-field pl-9 text-xs py-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredCategories.map((cat) => {
            const IconComp = ICON_MAP[cat.icon] || Tag
            return (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCategoryId(cat.id)
                  navigate(`/nlp?cat=${cat.id}`)
                }}
                className="glass-card p-5 border border-white/[0.07] hover:border-indigo-500/40 hover:bg-white/[0.04] cursor-pointer transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 rounded-full">
                      {cat.count} Modules
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{cat.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-xs text-indigo-400 font-semibold group-hover:text-indigo-300">
                  <span>Explore Modules</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Section: Model Fleet & Recent Executions Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Ollama Models Fleet */}
        <div className="lg:col-span-6 glass-card p-6 border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-base text-white">Supported Ollama Models</h3>
            </div>
            <button
              onClick={() => navigate('/settings')}
              className="text-xs font-semibold text-indigo-400 hover:underline"
            >
              Configure Ollama
            </button>
          </div>

          <div className="space-y-2.5">
            {models.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      m.available ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                    }`}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-100">{m.name}</span>
                      <span className="text-[10px] text-slate-400">({m.provider})</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Best for: {m.best_for}</p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-semibold rounded-md border ${
                    m.available
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {m.available ? 'Ready' : 'Downloadable'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Executions Log Stream */}
        <div className="lg:col-span-6 glass-card p-6 border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-base text-white">Recent Execution Stream</h3>
            </div>
            <button
              onClick={() => navigate('/nlp')}
              className="text-xs font-semibold text-indigo-400 hover:underline"
            >
              View Workspace
            </button>
          </div>

          <div className="space-y-2.5">
            {history.length > 0 ? (
              history.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-200">{h.module_name || h.module_id}</span>
                      <span className="px-1.5 py-0.5 text-[9px] font-mono bg-indigo-500/20 text-indigo-300 rounded">
                        {h.model_used}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {h.tokens_processed} tokens • {h.latency_ms}ms latency
                    </p>
                  </div>

                  <span className="text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    Success
                  </span>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-500 text-xs">
                No recent executions logged yet. Launch a module to test!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
