// Test 관련 타입 정의

export type TestStatus = 'passed' | 'failed' | 'pending'

export interface TestCase {
  id: string
  workflowId: string
  name: string
  description: string
  input: Record<string, any>
  expectedOutput: Record<string, any> | null
  actualOutput?: Record<string, any>
  status: TestStatus
  score?: number // LLM Judge 점수 (0-100)
  feedback?: string // LLM Judge 피드백
  lastRun?: string
  createdAt: string
  updatedAt?: string
}

export interface TestResult {
  testCaseId: string
  passed: boolean
  score: number
  accuracy: number
  consistency: number
  feedback: string
  timestamp: string
  details?: TestResultDetail[]
}

export interface TestResultDetail {
  field: string
  expected: any
  actual: any
  match: boolean
}

export interface TestSuite {
  id: string
  workflowId: string
  name: string
  testCases: TestCase[]
  summary?: TestSummary
}

export interface TestSummary {
  total: number
  passed: number
  failed: number
  pending: number
  averageScore: number
  lastRun?: string
}

export interface JudgeConfig {
  enabled: boolean
  rubric: string
  threshold: number // 0-100
  autoTriggerHITL: boolean // Human-in-the-loop
}

export interface AIGeneratedAnswer {
  testCaseId: string
  generatedOutput: Record<string, any>
  confidence: number
  timestamp: string
}
