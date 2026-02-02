// Workflow 관련 타입 정의

import type { WorkflowGuardrails } from './guardrail'

export type RiskLevel = 'low' | 'medium' | 'high'
export type WorkflowStatus = 'development' | 'deployed' | 'archived' | 'active' | 'draft'
export type DataSensitivity = 'low' | 'medium' | 'high'
export type QueryType = 'read-only' | 'write' | 'delete'

// Step 타입
export interface WorkflowStep {
  id: string
  name: string
  description?: string
  order: number
  type: 'prompt' | 'api_call' | 'data_transform' | 'conditional'
  config?: Record<string, any>
}

export interface Workflow {
  id: string
  title: string
  description: string
  providingUser: string // 제작자
  domainOwner: string // 실무 담당자
  department: string
  status: WorkflowStatus
  riskLevel: RiskLevel
  createdAt: string
  updatedAt: string
  lastModified: string
  version: string
}

export interface WorkflowDetail extends Workflow {
  purpose: string
  kpi: string
  dataSources: string[]
  rubric?: string

  // 통계
  stats: WorkflowStats

  // KPI
  kpiTarget: number
  kpiCurrent: number

  // Step (신규)
  steps: WorkflowStep[]

  // Guardrails (신규)
  guardrails?: WorkflowGuardrails

  // 권한
  permissions: WorkflowPermissions

  // Governance (governance → governanceAttributes로 변경)
  governanceAttributes: GovernanceAttributes
  policies: PolicyAssignment[]  // PolicyReference[] → PolicyAssignment[]

  // 버전 히스토리
  versionHistory?: VersionHistoryItem[]
}

export interface WorkflowStats {
  apiUsage: number
  pageViews: number
  satisfaction: number // 0-5
  totalRuns: number
  successRate: number
  avgResponseTime: number
  riskyQueries: number
}

export interface GovernanceAttributes {
  dataSensitivity: DataSensitivity
  hasExternalIntegration: boolean
  hasAutoApproval: boolean
  hasPiiAccess: boolean
  queryType: QueryType
}

export interface Permission {
  toolName: string
  accessLevel: string
  description: string
}

// Permission Entry 타입 (부서/개인 구분)
export interface PermissionEntry {
  type: 'user' | 'department'
  id: string
  name: string
  grantedAt: string
  grantedBy: string
}

export interface WorkflowPermissions {
  owner: string
  canEdit: PermissionEntry[]      // string[] → PermissionEntry[]
  canView: PermissionEntry[]      // string[] → PermissionEntry[]
}

// 부서 및 구성원 타입
export interface Department {
  id: string
  name: string
  members: DepartmentMember[]
}

export interface DepartmentMember {
  id: string
  name: string
  email: string
  role: string
}

export interface PolicyReference {
  id: string
  name: string
  description: string
  scope: 'all' | 'workflow' | 'department'
}

// Policy Assignment 타입 (승인 상태 포함)
export interface PolicyAssignment {
  policyId: string
  assignedAt: string
  assignedBy: string
  status: 'active' | 'pending_approval' | 'rejected'
  approvalRequest?: {
    requestedBy: string
    requestedAt: string
    reason: string
    approver?: string
    approvedAt?: string
    note?: string
  }
}

export interface VersionHistoryItem {
  version: string
  commitMessage: string
  author: string
  timestamp: string
  changes: string[]
}

export interface DeployConfig {
  url?: string
  customPath?: string
  accessControl: {
    departments?: string[]
    roles?: string[]
  }
}

export interface WorkflowSettings {
  autoSave: boolean
  autoSaveInterval: number // seconds
  notifications: {
    buildComplete: boolean
    testFailure: boolean
    email?: string
    slack?: string
  }
  resourceLimits: {
    maxExecutionTime: number // seconds
    maxApiCalls: number
    onExceed: 'stop' | 'warn'
  }
}
