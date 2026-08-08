import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Boxes,
  Workflow,
  BarChart2,
  Settings,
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
  Award,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react'
import api from '@/services/api'
import { NLPCategory } from '@/types/nlp'

// Icon map for 31 categories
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

interface SidebarProps {
  selectedCategoryId?: number | null
  onSelectCategory?: (catId: number | null) => void
}

export default function Sidebar({ selectedCategoryId, onSelectCategory }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [categories, setCategories] = useState<NLPCategory[]>([])
  const [catSearch, setCatSearch] = useState('')

  useEffect(() => {
    async function loadCats() {
      try {
        const res = await api.getCategories()
        setCategories(res.categories || [])
      } catch (e) {
        // fallback categories list if needed
      }
    }
    loadCats()
  }, [])

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(catSearch.toLowerCase())
  )

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: '325 NLP Modules', path: '/nlp', icon: Boxes, badge: '325' },
    { label: 'Platform Analytics', path: '/analytics', icon: BarChart2 },
    { label: 'Settings & Ollama', path: '/settings', icon: Settings },
  ]

  return (
    <aside
      className={`relative flex flex-col bg-[#08081a]/95 backdrop-blur-xl border-r border-white/[0.07] h-[calc(100vh-61px)] transition-all duration-300 z-30 ${
        collapsed ? 'w-16' : 'w-72'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-[#12122b] border border-white/[0.15] text-slate-300 hover:text-white flex items-center justify-center shadow-lg transition-all z-40"
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Main Navigation Items */}
      <div className="p-3 border-b border-white/[0.06] space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/30 text-white border border-indigo-500/40 shadow-lg shadow-indigo-900/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Categories Header & Search (Only when expanded) */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Filter className="w-3 h-3 text-indigo-400" />
              Categories (31)
            </span>
            <button
              onClick={() => onSelectCategory?.(null)}
              className={`text-[10px] font-semibold hover:underline ${
                selectedCategoryId === null ? 'text-indigo-400 font-bold' : 'text-slate-400'
              }`}
            >
              Show All
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
            <input
              type="text"
              value={catSearch}
              onChange={(e) => setCatSearch(e.target.value)}
              placeholder="Filter 31 categories..."
              className="w-full bg-white/[0.04] border border-white/[0.07] rounded-lg pl-8 pr-3 py-1.5 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
            />
          </div>
        </div>
      )}

      {/* Category List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5 custom-scrollbar">
        {filteredCategories.map((cat) => {
          const IconComp = ICON_MAP[cat.icon] || Tag
          const isSelected = selectedCategoryId === cat.id

          return (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory?.(cat.id)
                navigate(`/nlp/category/${cat.id}`)
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 group ${
                isSelected
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
              title={collapsed ? cat.name : cat.desc}
            >
              <div className="flex items-center gap-2.5 truncate">
                <IconComp
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isSelected ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                {!collapsed && <span className="truncate text-[11px]">{cat.name}</span>}
              </div>
              {!collapsed && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-slate-400 group-hover:text-slate-300">
                  {cat.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Footer Banner */}
      {!collapsed && (
        <div className="p-3 border-t border-white/[0.06] bg-gradient-to-br from-indigo-950/40 to-purple-950/40">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-xs font-bold text-slate-200">Local AI Engine</span>
          </div>
          <p className="text-[10px] text-slate-400">
            Powered by Ollama with 8+ models (Llama 3, Mistral, DeepSeek). Zero data lock-in.
          </p>
        </div>
      )}
    </aside>
  )
}
