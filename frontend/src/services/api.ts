import useAuthStore from '@/store/authStore'
import {
  NLPCategory,
  NLPModule,
  OllamaModel,
  NLPExecutionRequest,
  NLPExecutionResult,
  ExecutionHistoryItem,
  PromptTemplate,
  ModuleAnalytics,
  ModuleSchema,
  ModuleDocs,
  OrchestrationStep,
  OrchestrationResult,
  PlatformAnalytics,
} from '@/types/nlp'

const BASE_URL = '/api/v1'

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = useAuthStore.getState().token
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.detail || `Request failed with status ${response.status}`)
  }

  return response.json()
}

export const api = {
  // Auth
  async login(formData: FormData) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      body: formData,
    })
    if (!response.ok) throw new Error('Invalid email or password')
    return response.json()
  },

  async register(data: { email: string; full_name: string; password: string; role?: string }) {
    return request<{ access_token: string; user_id: string; email: string; full_name: string; role: string }>(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    )
  },

  async getMe() {
    return request<{ id: string; email: string; full_name: string; role: string }>('/auth/me')
  },

  // NLP Categories & Modules
  async getCategories(): Promise<{ total_modules: number; total_categories: number; categories: NLPCategory[] }> {
    return request('/nlp/categories')
  },

  async getModels(): Promise<{ models: OllamaModel[]; ollama_online: boolean }> {
    return request('/nlp/models')
  },

  async executeModule(data: NLPExecutionRequest): Promise<NLPExecutionResult> {
    return request('/nlp/modules/execute', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async uploadAndExecute(moduleId: string, file: File, model = 'llama3', systemPrompt = ''): Promise<NLPExecutionResult> {
    const token = useAuthStore.getState().token
    const formData = new FormData()
    formData.append('file', file)
    formData.append('module_id', moduleId)
    formData.append('model', model)
    formData.append('system_prompt', systemPrompt)

    const response = await fetch(`${BASE_URL}/nlp/modules/upload-execute`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    })

    if (!response.ok) throw new Error('Upload & execution failed')
    return response.json()
  },

  async getModuleAnalytics(moduleId: string): Promise<ModuleAnalytics> {
    return request(`/nlp/modules/${moduleId}/analytics`)
  },

  async getModuleSchema(moduleId: string): Promise<ModuleSchema> {
    return request(`/nlp/modules/${moduleId}/schema`)
  },

  async getModuleDocs(moduleId: string): Promise<ModuleDocs> {
    return request(`/nlp/modules/${moduleId}/docs`)
  },

  async orchestratePipeline(steps: OrchestrationStep[], inputText: string, model = 'llama3'): Promise<OrchestrationResult> {
    return request('/nlp/orchestrate', {
      method: 'POST',
      body: JSON.stringify({
        pipeline_steps: steps,
        input_text: inputText,
        model,
      }),
    })
  },

  async getHistory(limit = 20, moduleId?: string): Promise<{ total: number; executions: ExecutionHistoryItem[] }> {
    const query = new URLSearchParams({ limit: String(limit) })
    if (moduleId) query.append('module_id', moduleId)
    return request(`/nlp/history?${query.toString()}`)
  },

  async getTemplates(moduleId: string): Promise<{ module_id: string; templates: PromptTemplate[] }> {
    return request(`/nlp/templates/${moduleId}`)
  },

  async getOllamaStatus(): Promise<{ online: boolean; models: string[]; base_url: string }> {
    return request('/nlp/ollama/status')
  },

  async getPlatformAnalytics(): Promise<PlatformAnalytics> {
    return request('/nlp/analytics/platform')
  },
}

export default api
