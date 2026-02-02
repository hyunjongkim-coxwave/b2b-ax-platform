// API 관련 타입 정의

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
export type ApiStatus = 'active' | 'inactive' | 'error'

export interface ApiEndpoint {
  id: string
  workflowId: string
  name: string
  endpoint: string
  method: HttpMethod
  description?: string
  status: ApiStatus

  // Request
  headers?: Record<string, string>
  queryParams?: ApiParameter[]
  bodySchema?: Record<string, any>

  // Response
  responseSchema?: Record<string, any>
  sampleResponse?: any

  // Settings
  rateLimit?: RateLimitConfig
  timeout?: number // milliseconds
  retryConfig?: RetryConfig

  // Monitoring
  lastCalled?: string
  callCount?: number
  averageResponseTime?: number
  errorRate?: number
}

export interface ApiParameter {
  name: string
  type: 'string' | 'number' | 'boolean' | 'array' | 'object'
  required: boolean
  description?: string
  defaultValue?: any
  example?: any
}

export interface RateLimitConfig {
  enabled: boolean
  maxCalls: number
  windowMs: number // time window in milliseconds
  perUser?: boolean
}

export interface RetryConfig {
  enabled: boolean
  maxRetries: number
  retryDelay: number // milliseconds
  backoffMultiplier?: number
}

export interface ApiTestRequest {
  endpoint: string
  method: HttpMethod
  headers?: Record<string, string>
  queryParams?: Record<string, string>
  body?: any
}

export interface ApiTestResponse {
  success: boolean
  statusCode: number
  headers: Record<string, string>
  body: any
  responseTime: number
  timestamp: string
  error?: string
}

export interface ApiCallLog {
  id: string
  apiEndpointId: string
  timestamp: string
  method: HttpMethod
  endpoint: string
  statusCode: number
  responseTime: number
  success: boolean
  error?: string
  requestBody?: any
  responseBody?: any
}
