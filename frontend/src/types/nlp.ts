export interface NLPCategory {
  id: number
  name: string
  count: number
  icon: string
  desc: string
}

export interface NLPModule {
  id: string
  name: string
  category_id: number
  category_name: string
  description: string
  icon: string
  tags: string[]
  sample_prompt: string
  sample_problems: string[]
  popular?: boolean
}

export interface OllamaModel {
  id: string
  name: string
  provider: string
  best_for: string
  available: boolean
}

export interface NLPExecutionRequest {
  module_id: string
  module_name?: string
  text: string
  model?: string
  temperature?: number
  top_k?: number
  system_prompt?: string
  pipeline_steps?: string[]
}

export interface NLPExecutionResult {
  output: string
  latency_ms: number
  confidence: string
  tokens_processed: number
  vector_similarity: number
  model_used: string
  module_id: string
  source: 'ollama' | 'fallback'
}

export interface ExecutionHistoryItem {
  id: number
  module_id: string
  module_name: string
  model_used: string
  latency_ms: number
  tokens_processed: number
  success: boolean
  created_at: string
}

export interface PromptTemplate {
  id: number
  name: string
  description: string
  system_prompt: string
  sample_input: string
  model_preference: string
  usage_count: number
}

export interface ModuleAnalytics {
  module_id: string
  total_executions: number
  avg_latency_ms: number
  avg_vector_score: number
  last_execution_at: string
  monthly_trend: number[]
  model_usage: Record<string, number>
  success_rate: number
  p95_latency_ms: number
}

export interface ModuleSchema {
  module_id: string
  table_name: string
  columns: Array<{ name: string; type: string; constraints: string }>
  ddl: string
  indexes: string[]
}

export interface ModuleDocs {
  module_id: string
  name: string
  api_endpoint: string
  http_method: string
  request_schema: Record<string, string>
  response_schema: Record<string, string>
  curl_example: string
  python_example: string
}

export interface OrchestrationStep {
  module_id: string
  module_name: string
  order: number
}

export interface OrchestrationResult {
  pipeline_results: Array<{
    step: number
    module_id: string
    module_name: string
    output: string
    latency_ms: number
  }>
  total_latency_ms: number
  steps_executed: number
  final_output: string
}

export interface PlatformAnalytics {
  total_executions: number
  avg_latency_ms: number
  active_modules_today: number
  top_categories: Array<{ name: string; executions: number }>
  monthly_executions: number[]
  model_distribution: Record<string, number>
}
