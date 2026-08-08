import { useState, useEffect } from 'react'
import { useOutletContext, useSearchParams, useParams, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import {
  Boxes,
  Play,
  Upload,
  Cpu,
  Sliders,
  Copy,
  Check,
  Code2,
  Database,
  BarChart2,
  BookOpen,
  Workflow,
  Sparkles,
  Zap,
  Search,
  FileText,
  Plus,
  Trash2,
  ArrowRight,
  RefreshCw,
  Layers,
  ChevronRight,
  HelpCircle,
  Grid,
} from 'lucide-react'
import api from '@/services/api'
import {
  NLPCategory,
  NLPModule,
  OllamaModel,
  NLPExecutionResult,
  ModuleAnalytics,
  ModuleSchema,
  ModuleDocs,
  OrchestrationStep,
  OrchestrationResult,
} from '@/types/nlp'
import { ALL_325_MODULES } from '@/data/modules'

export default function NLPPage() {
  const { moduleId, catId } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const { selectedCategoryId, setSelectedCategoryId, searchQuery } = useOutletContext<{
    selectedCategoryId: number | null
    setSelectedCategoryId: (id: number | null) => void
    searchQuery: string
  }>()

  const [categories, setCategories] = useState<NLPCategory[]>([])
  const [models, setModels] = useState<OllamaModel[]>([])
  const [activeModule, setActiveModule] = useState<NLPModule>(ALL_325_MODULES[0])
  const [activeTab, setActiveTab] = useState<'playground' | 'orchestrator' | 'analytics' | 'schema' | 'docs'>('playground')
  const [viewMode, setViewMode] = useState<'workspace' | 'grid'>('workspace')

  // Execution parameters
  const [inputText, setInputText] = useState(ALL_325_MODULES[0].sample_prompt)
  const [selectedModel, setSelectedModel] = useState('llama3')
  const [temperature, setTemperature] = useState(0.7)
  const [systemPrompt, setSystemPrompt] = useState('')
  const [isExecuting, setIsExecuting] = useState(false)
  const [executionResult, setExecutionResult] = useState<NLPExecutionResult | null>(null)
  const [copied, setCopied] = useState(false)

  // Sub-tabs data
  const [moduleAnalytics, setModuleAnalytics] = useState<ModuleAnalytics | null>(null)
  const [moduleSchema, setModuleSchema] = useState<ModuleSchema | null>(null)
  const [moduleDocs, setModuleDocs] = useState<ModuleDocs | null>(null)

  // Orchestrator State
  const [pipelineSteps, setPipelineSteps] = useState<OrchestrationStep[]>([
    { module_id: ALL_325_MODULES[0].id, module_name: ALL_325_MODULES[0].name, order: 1 },
    { module_id: ALL_325_MODULES[15].id, module_name: ALL_325_MODULES[15].name, order: 2 },
  ])
  const [orchestrationResult, setOrchestrationResult] = useState<OrchestrationResult | null>(null)
  const [isOrchestrating, setIsOrchestrating] = useState(false)

  useEffect(() => {
    async function init() {
      try {
        const [catRes, modelRes] = await Promise.all([api.getCategories(), api.getModels()])
        setCategories(catRes.categories || [])
        setModels(modelRes.models || [])
      } catch (e) {
        console.error(e)
      }
    }
    init()
  }, [])

  // Sync URL params (moduleId, catId, searchParams) with active module selection
  useEffect(() => {
    if (moduleId) {
      const found = ALL_325_MODULES.find(
        (m) => m.id === moduleId || m.id.toLowerCase() === moduleId.toLowerCase()
      )
      if (found) {
        setActiveModule(found)
        setInputText(found.sample_prompt)
        return
      }
    }

    if (catId) {
      const cNum = Number(catId)
      setSelectedCategoryId(cNum)
      const found = ALL_325_MODULES.find((m) => m.category_id === cNum)
      if (found) {
        setActiveModule(found)
        setInputText(found.sample_prompt)
        return
      }
    }

    const catIdParam = searchParams.get('cat')
    if (catIdParam) {
      const cNum = Number(catIdParam)
      setSelectedCategoryId(cNum)
      const found = ALL_325_MODULES.find((m) => m.category_id === cNum)
      if (found) {
        setActiveModule(found)
        setInputText(found.sample_prompt)
      }
    }
  }, [moduleId, catId, searchParams])

  // Filter modules across ALL 325
  const currentCatId = catId ? Number(catId) : selectedCategoryId
  const filteredModules = ALL_325_MODULES.filter((m) => {
    const matchesCat = currentCatId ? m.category_id === currentCatId : true
    const matchesQuery = searchQuery
      ? m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      : true
    return matchesCat && matchesQuery
  })

  const handleModuleSelect = (mod: NLPModule) => {
    setActiveModule(mod)
    setInputText(mod.sample_prompt)
    setExecutionResult(null)
    setViewMode('workspace')
    navigate(`/nlp/${mod.id}`)
    if (activeTab === 'schema') loadSchema(mod.id)
    if (activeTab === 'analytics') loadAnalytics(mod.id)
    if (activeTab === 'docs') loadDocs(mod.id)
  }

  const handleExecute = async () => {
    if (!inputText.trim()) return
    setIsExecuting(true)
    try {
      const res = await api.executeModule({
        module_id: activeModule.id,
        module_name: activeModule.name,
        text: inputText,
        model: selectedModel,
        temperature,
        system_prompt: systemPrompt,
      })
      setExecutionResult(res)
    } catch (err: any) {
      setExecutionResult({
        output: `### Error Executing Module\n${err.message || 'Execution error occurred'}`,
        latency_ms: 120,
        confidence: '0%',
        tokens_processed: 0,
        vector_similarity: 0,
        model_used: selectedModel,
        module_id: activeModule.id,
        source: 'fallback',
      })
    } finally {
      setIsExecuting(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsExecuting(true)
    try {
      const res = await api.uploadAndExecute(activeModule.id, file, selectedModel, systemPrompt)
      setExecutionResult(res)
    } catch (err: any) {
      alert(`File processing error: ${err.message}`)
    } finally {
      setIsExecuting(false)
    }
  }

  const loadAnalytics = async (modId: string) => {
    try {
      const data = await api.getModuleAnalytics(modId)
      setModuleAnalytics(data)
    } catch (e) {}
  }

  const loadSchema = async (modId: string) => {
    try {
      const data = await api.getModuleSchema(modId)
      setModuleSchema(data)
    } catch (e) {}
  }

  const loadDocs = async (modId: string) => {
    try {
      const data = await api.getModuleDocs(modId)
      setModuleDocs(data)
    } catch (e) {}
  }

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab)
    if (tab === 'analytics') loadAnalytics(activeModule.id)
    if (tab === 'schema') loadSchema(activeModule.id)
    if (tab === 'docs') loadDocs(activeModule.id)
  }

  const handleRunOrchestrator = async () => {
    setIsOrchestrating(true)
    try {
      const res = await api.orchestratePipeline(pipelineSteps, inputText, selectedModel)
      setOrchestrationResult(res)
    } catch (e: any) {
      alert(`Orchestration error: ${e.message}`)
    } finally {
      setIsOrchestrating(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 animate-fade-up max-w-7xl mx-auto">
      {/* Left Column: Sub-Website Module Browser Catalog (All 325 Modules) */}
      <div className="w-full lg:w-80 glass-card p-4 flex flex-col h-[calc(100vh-110px)] border border-white/[0.08] shrink-0 text-left">
        <div className="pb-3 border-b border-white/[0.07] mb-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm text-white flex items-center gap-2">
              <Boxes className="w-4 h-4 text-indigo-400" />
              <span>Catalog ({filteredModules.length})</span>
            </h2>
            <span className="text-[10px] font-mono text-slate-400 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-bold">
              325 Total
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Select a submodule to launch workspace</p>
        </div>

        {/* Module Items Scroll Container */}
        <div className="flex-1 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
          {filteredModules.map((mod) => {
            const isSelected = activeModule.id === mod.id
            return (
              <button
                key={mod.id}
                onClick={() => handleModuleSelect(mod)}
                className={`w-full text-left p-3 rounded-xl border transition-all duration-150 group ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-indigo-500/40 text-white shadow-lg'
                    : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.05] text-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-bold text-xs group-hover:text-indigo-300 transition-colors">
                    {mod.name}
                  </span>
                  <span className="text-[9px] font-semibold text-slate-400 bg-white/[0.06] px-1.5 py-0.5 rounded shrink-0">
                    Cat #{mod.category_id}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-tight">{mod.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {mod.tags.map((tag) => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.2 bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Right Column: Interactive Sub-Website Workspace or Category Grid */}
      <div className="flex-1 glass-card p-6 flex flex-col h-[calc(100vh-110px)] border border-white/[0.08] text-left overflow-y-auto custom-scrollbar">
        {/* Workspace Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/[0.08] gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                {activeModule.category_name}
              </span>
              <span className="text-xs font-mono text-slate-400">submodule: {activeModule.id}</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-1">{activeModule.name}</h1>
            <p className="text-xs text-slate-400">{activeModule.description}</p>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] text-xs">
              <button
                onClick={() => setViewMode('workspace')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all ${
                  viewMode === 'workspace' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" /> Workspace
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all ${
                  viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" /> Submodules Directory ({filteredModules.length})
              </button>
            </div>
          </div>
        </div>

        {/* VIEW MODE 1: Submodule Directory Grid */}
        {viewMode === 'grid' && (
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">
                Submodule Directory for {currentCatId ? `Category #${currentCatId}` : 'All 325 Modules'} ({filteredModules.length} Submodules)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredModules.map((mod) => (
                <div
                  key={mod.id}
                  onClick={() => handleModuleSelect(mod)}
                  className="glass-card p-4 border border-white/[0.07] hover:border-indigo-500/40 hover:bg-white/[0.04] cursor-pointer transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 text-[9px] font-mono bg-indigo-500/15 text-indigo-300 rounded">
                        {mod.category_name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">#{mod.id}</span>
                    </div>

                    <h4 className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors">
                      {mod.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{mod.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                    <span>Launch AI Website</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW MODE 2: Active Submodule Interactive Workspace */}
        {viewMode === 'workspace' && (
          <>
            {/* Sub-Tab Navigation Bar */}
            <div className="flex bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] overflow-x-auto shrink-0 mt-4">
              <button
                onClick={() => handleTabChange('playground')}
                className={`tab-btn ${activeTab === 'playground' ? 'active' : ''}`}
              >
                <Play className="w-3.5 h-3.5 text-indigo-400" />
                <span>Playground</span>
              </button>
              <button
                onClick={() => handleTabChange('orchestrator')}
                className={`tab-btn ${activeTab === 'orchestrator' ? 'active' : ''}`}
              >
                <Workflow className="w-3.5 h-3.5 text-purple-400" />
                <span>Orchestrator</span>
              </button>
              <button
                onClick={() => handleTabChange('analytics')}
                className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
              >
                <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Analytics</span>
              </button>
              <button
                onClick={() => handleTabChange('schema')}
                className={`tab-btn ${activeTab === 'schema' ? 'active' : ''}`}
              >
                <Database className="w-3.5 h-3.5 text-amber-400" />
                <span>Auto DDL</span>
              </button>
              <button
                onClick={() => handleTabChange('docs')}
                className={`tab-btn ${activeTab === 'docs' ? 'active' : ''}`}
              >
                <Code2 className="w-3.5 h-3.5 text-pink-400" />
                <span>API Docs</span>
              </button>
            </div>

            {/* TAB CONTENT: 1. PLAYGROUND */}
            {activeTab === 'playground' && (
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 overflow-hidden">
                {/* Left Controls & Input Text */}
                <div className="lg:col-span-6 flex flex-col space-y-4">
                  {/* Parameters Panel */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                          Select Ollama Model
                        </label>
                        <select
                          value={selectedModel}
                          onChange={(e) => setSelectedModel(e.target.value)}
                          className="input-field py-1.5 text-xs font-semibold bg-white/[0.06]"
                        >
                          {models.map((m) => (
                            <option key={m.id} value={m.id} className="bg-[#0d0d21] text-slate-200">
                              {m.name} ({m.provider})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <Sliders className="w-3.5 h-3.5 text-purple-400" /> Temperature
                          </span>
                          <span className="font-mono text-[11px] text-indigo-300">{temperature}</span>
                        </label>
                        <input
                          type="range"
                          min="0.0"
                          max="1.0"
                          step="0.1"
                          value={temperature}
                          onChange={(e) => setTemperature(parseFloat(e.target.value))}
                          className="w-full accent-indigo-500 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        System Prompt Override (Optional)
                      </label>
                      <input
                        type="text"
                        value={systemPrompt}
                        onChange={(e) => setSystemPrompt(e.target.value)}
                        placeholder="e.g. You are an expert AI analysis assistant..."
                        className="input-field text-xs py-1.5"
                      />
                    </div>
                  </div>

                  {/* 3 Sample Problems Selection Bar for EVERY submodule */}
                  {activeModule.sample_problems && activeModule.sample_problems.length > 0 && (
                    <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/25 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          3 Sample Test Problems for {activeModule.name}:
                        </span>
                        <span className="text-[10px] text-slate-400">Click to load problem into input box</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {activeModule.sample_problems.map((prob, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setInputText(prob)}
                            className={`p-2 rounded-xl text-[11px] font-semibold transition-all text-left border ${
                              inputText === prob
                                ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-900/40'
                                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border-white/[0.08]'
                            }`}
                          >
                            <div className="font-bold">Sample Problem #{idx + 1}</div>
                            <div className="text-[9px] text-slate-300 opacity-80 truncate mt-0.5">{prob.slice(0, 35)}...</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Input Text Box */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-indigo-400" /> Input Payload / Problem Text
                      </label>
                      <label className="cursor-pointer text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload .PDF / .TXT</span>
                        <input type="file" accept=".pdf,.txt" onChange={handleFileUpload} className="hidden" />
                      </label>
                    </div>

                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Paste or enter problem text to process with this NLP submodule..."
                      className="w-full flex-1 min-h-[160px] input-field font-mono text-xs p-3 leading-relaxed resize-none"
                    />
                  </div>

                  <button
                    onClick={handleExecute}
                    disabled={isExecuting || !inputText.trim()}
                    className="btn-primary py-3 flex items-center justify-center gap-2 text-sm shadow-indigo-600/40"
                  >
                    {isExecuting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>Executing Submodule...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-current" />
                        <span>Execute {activeModule.name}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Right Output Panel */}
                <div className="lg:col-span-6 flex flex-col h-full rounded-2xl bg-[#080818] border border-white/[0.08] p-4 overflow-hidden">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold text-xs text-white">AI Output & Analysis</span>
                    </div>

                    {executionResult && (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                          {executionResult.latency_ms}ms • {executionResult.tokens_processed} tokens
                        </span>
                        <button
                          onClick={() => copyToClipboard(executionResult.output)}
                          className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-all"
                          title="Copy Output"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Output Response Area */}
                  <div className="flex-1 overflow-y-auto text-xs text-slate-200 custom-scrollbar pr-2 leading-relaxed">
                    {executionResult ? (
                      <div className="prose prose-invert prose-xs max-w-none">
                        <ReactMarkdown>{executionResult.output}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
                          <Play className="w-6 h-6 text-slate-600 ml-0.5" />
                        </div>
                        <p className="text-xs">Select a Sample Problem above or enter text, then click "Execute Submodule".</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 2. ORCHESTRATOR */}
            {activeTab === 'orchestrator' && (
              <div className="pt-6 space-y-6">
                <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-purple-400" />
                      <span>AI Pipeline Orchestrator — Chain 325 NLP Submodules</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Sequential processing: Output of step 1 flows into input of step 2 automatically.
                    </p>
                  </div>

                  <button
                    onClick={handleRunOrchestrator}
                    disabled={isOrchestrating}
                    className="btn-primary py-2 px-4 text-xs flex items-center gap-2"
                  >
                    {isOrchestrating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    <span>Execute Chain</span>
                  </button>
                </div>

                {/* Pipeline Configuration Steps */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-300">Configured Pipeline Steps:</span>
                  <div className="flex flex-col sm:flex-row items-center gap-3 overflow-x-auto py-2">
                    {pipelineSteps.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] min-w-[200px]">
                          <span className="text-[10px] font-bold text-purple-400 uppercase">Step {step.order}</span>
                          <p className="font-bold text-xs text-white mt-1">{step.module_name}</p>
                        </div>
                        {idx < pipelineSteps.length - 1 && <ChevronRight className="w-5 h-5 text-slate-600 shrink-0" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orchestration Results Output */}
                {orchestrationResult && (
                  <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                    <h4 className="font-bold text-xs text-white">Pipeline Execution Results</h4>
                    <div className="space-y-3">
                      {orchestrationResult.pipeline_results.map((res) => (
                        <div key={res.step} className="p-4 rounded-xl bg-[#0a0a1a] border border-white/[0.08] space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-indigo-300">Step {res.step}: {res.module_name}</span>
                            <span className="text-[10px] font-mono text-emerald-400">{res.latency_ms}ms</span>
                          </div>
                          <p className="text-xs text-slate-300 font-mono bg-black/40 p-2 rounded">{res.output}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: 3. MODULE ANALYTICS */}
            {activeTab === 'analytics' && (
              <div className="pt-6 space-y-6">
                <h3 className="font-bold text-sm text-white">Real-Time Performance Analytics for #{activeModule.id}</h3>
                {moduleAnalytics ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="glass-card p-4 border border-white/[0.08]">
                      <span className="text-xs text-slate-400">Total Module Executions</span>
                      <p className="text-2xl font-bold text-white mt-1">{moduleAnalytics.total_executions}</p>
                    </div>
                    <div className="glass-card p-4 border border-white/[0.08]">
                      <span className="text-xs text-slate-400">Avg Latency</span>
                      <p className="text-2xl font-bold text-emerald-400 mt-1">{moduleAnalytics.avg_latency_ms} ms</p>
                    </div>
                    <div className="glass-card p-4 border border-white/[0.08]">
                      <span className="text-xs text-slate-400">Success Rate</span>
                      <p className="text-2xl font-bold text-indigo-400 mt-1">{moduleAnalytics.success_rate}%</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Loading module analytics...</p>
                )}
              </div>
            )}

            {/* TAB CONTENT: 4. AUTO DDL SCHEMA */}
            {activeTab === 'schema' && (
              <div className="pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-400" />
                    <span>Auto-Generated Database DDL Schema for {activeModule.name}</span>
                  </h3>
                  {moduleSchema && (
                    <button
                      onClick={() => copyToClipboard(moduleSchema.ddl)}
                      className="btn-outline py-1 px-3 text-xs flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy SQL DDL
                    </button>
                  )}
                </div>

                {moduleSchema ? (
                  <div className="space-y-4">
                    <pre className="code-block text-xs leading-relaxed text-indigo-200">{moduleSchema.ddl}</pre>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Loading database DDL schema...</p>
                )}
              </div>
            )}

            {/* TAB CONTENT: 5. API DOCS */}
            {activeTab === 'docs' && (
              <div className="pt-6 space-y-4">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-pink-400" />
                  <span>API Integration Snippets for {activeModule.name}</span>
                </h3>

                {moduleDocs ? (
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-bold text-slate-300">cURL Example</span>
                      <pre className="code-block text-xs text-emerald-300 mt-1">{moduleDocs.curl_example}</pre>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-slate-300">Python (httpx) Example</span>
                      <pre className="code-block text-xs text-indigo-300 mt-1">{moduleDocs.python_example}</pre>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Loading API documentation...</p>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
