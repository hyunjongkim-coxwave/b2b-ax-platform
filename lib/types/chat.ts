// Chat 관련 타입 정의

export type MessageRole = 'user' | 'assistant' | 'system'
export type MessageType = 'text' | 'code' | 'plan' | 'requirement' | 'template'

export interface ChatMessage {
  id: string
  workflowId: string
  role: MessageRole
  type: MessageType
  content: string
  timestamp: string
  metadata?: MessageMetadata
}

export interface MessageMetadata {
  codeLanguage?: string
  step?: number
  attachments?: string[]
  isStreaming?: boolean
}

export interface ContextState {
  workflowId: string
  changes: ContextChange[]
  timestamp: string
}

export interface ContextChange {
  type: 'code' | 'api' | 'data' | 'config'
  description: string
  timestamp: string
}

export interface RequirementTemplate {
  department: string
  purpose: string
  kpi: string
  dataSources: string[]
  rubric?: string
}

export type AIModel = 'gpt-4' | 'claude-3' | 'custom'

export interface ChatState {
  messages: ChatMessage[]
  contextStates: ContextState[]
  selectedModel: AIModel
  isLoading: boolean
}
