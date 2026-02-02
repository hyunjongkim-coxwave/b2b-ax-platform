// Governance 관련 타입 정의

import { RiskLevel, DataSensitivity, QueryType } from './workflow'

export interface RiskAssessment {
  level: RiskLevel
  attributes: RiskAttributes
  calculatedAt: string
  overrideRequest?: OverrideRequest
}

export interface RiskAttributes {
  dataSensitivity: DataSensitivity
  hasExternalIntegration: boolean
  hasAutoApproval: boolean
  hasPiiAccess: boolean
  queryType: QueryType
}

export interface OverrideRequest {
  id: string
  requestedLevel: RiskLevel
  currentLevel: RiskLevel
  reason: string
  requestedBy: string
  requestedAt: string
  status: 'pending' | 'approved' | 'rejected'
  reviewedBy?: string
  reviewedAt?: string
  reviewNote?: string
}

export interface Policy {
  id: string
  name: string
  description: string
  scope: PolicyScope
  status: 'active' | 'inactive' | 'draft'
  rules: PolicyRule[]
  createdBy: string
  createdAt: string
  updatedAt?: string
}

export type PolicyScope = 'all' | 'workflow' | 'department'

export interface PolicyRule {
  id: string
  condition: PolicyCondition
  action: PolicyAction
  priority: number
}

export interface PolicyCondition {
  type: 'data_access' | 'api_call' | 'user_permission' | 'time_based' | 'data_sensitivity'
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'in' | 'not_in'
  value: any
  description: string
}

export interface PolicyAction {
  type: 'allow' | 'block' | 'warn' | 'require_approval' | 'log_only'
  notifyUsers?: string[]
  escalateTo?: string
  message?: string
}

export interface PolicyJudgment {
  id: string
  timestamp: string
  workflowId: string
  workflowName: string
  policyId: string
  policyName: string
  result: 'allowed' | 'blocked' | 'warned' | 'approval_required'
  details: string
  metadata?: Record<string, any>
}

export interface PolicyTemplate {
  id: string
  name: string
  description: string
  category: 'data_access' | 'query_restriction' | 'api_call' | 'time_based' | 'cost_limit'
  templateRules: PolicyRule[]
}

export interface ApprovalProcess {
  workflowId: string
  riskLevel: RiskLevel
  requiredApprovers: string[]
  steps: ApprovalStep[]
  currentStep: number
  status: 'pending' | 'approved' | 'rejected'
}

export interface ApprovalStep {
  order: number
  approverRole: string
  approvedBy?: string
  approvedAt?: string
  comments?: string
}
