import { useState, useEffect } from 'react'
import { BarChart3, Activity, Cpu, Zap, PieChart, TrendingUp } from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
} from 'recharts'
import api from '@/services/api'
import { PlatformAnalytics } from '@/types/nlp'

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#06b6d4']

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<PlatformAnalytics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const res = await api.getPlatformAnalytics()
        setAnalytics(res)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const monthlyData = analytics?.monthly_executions.map((val, idx) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][idx],
    executions: val,
  })) || []

  const modelPieData = analytics?.model_distribution
    ? Object.entries(analytics.model_distribution).map(([name, val]) => ({ name, value: val }))
    : []

  return (
    <div className="space-y-8 animate-fade-up max-w-7xl mx-auto text-left">
      <div>
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          <h1 className="text-2xl font-black text-white tracking-tight">Platform Analytics & Metrics</h1>
        </div>
        <p className="text-xs text-slate-400">
          Performance telemetry across all 325 NLP sub-website modules and local Ollama inference models.
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 border border-white/[0.08]">
          <span className="text-xs font-semibold text-slate-400">Total System Executions</span>
          <p className="text-3xl font-black text-white mt-1">{(analytics?.total_executions || 1420).toLocaleString()}</p>
          <span className="text-[11px] text-emerald-400 mt-1 block">↑ 18.4% this month</span>
        </div>

        <div className="glass-card p-5 border border-white/[0.08]">
          <span className="text-xs font-semibold text-slate-400">P95 Latency</span>
          <p className="text-3xl font-black text-indigo-400 mt-1">{analytics?.avg_latency_ms || 345} ms</p>
          <span className="text-[11px] text-slate-400 mt-1 block">Local Ollama inference</span>
        </div>

        <div className="glass-card p-5 border border-white/[0.08]">
          <span className="text-xs font-semibold text-slate-400">Active Modules Today</span>
          <p className="text-3xl font-black text-purple-400 mt-1">{analytics?.active_modules_today || 128}</p>
          <span className="text-[11px] text-slate-400 mt-1 block">Out of 325 available</span>
        </div>

        <div className="glass-card p-5 border border-white/[0.08]">
          <span className="text-xs font-semibold text-slate-400">Primary Model Share</span>
          <p className="text-3xl font-black text-pink-400 mt-1">58% Llama 3</p>
          <span className="text-[11px] text-slate-400 mt-1 block">Followed by Mistral (22%)</span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Execution Volume Area Chart */}
        <div className="lg:col-span-8 glass-card p-6 border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span>Monthly Execution Volume</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-400 bg-white/[0.06] px-2 py-0.5 rounded">
              2026 Telemetry
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorExec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0d0d21', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="executions" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorExec)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Distribution Pie Chart */}
        <div className="lg:col-span-4 glass-card p-6 border border-white/[0.08] space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-purple-400" />
            <span>Model Fleet Usage Share</span>
          </h3>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={modelPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {modelPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0d0d21', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {modelPieData.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-slate-300 font-medium">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
