// Audit Log 관련 타입 정의

export type AuditActionType =
  | 'query_execution'
  | 'file_access'
  | 'approval'
  | 'rejection'
  | 'config_change'
  | 'deployment'
  | 'rollback'
  | 'policy_violation'
  | 'api_call'

export interface AuditLog {
  id: string
  timestamp: string
  workflowId: string
  workflowName: string
  actionType: AuditActionType
  user: string
  details: string
  metadata?: AuditMetadata
  severity?: 'info' | 'warning' | 'error' | 'critical'
}

export interface AuditMetadata {
  // Query execution
  query?: string
  rowCount?: number
  executionTime?: string

  // File access
  filePath?: string
  fileSize?: number
  accessType?: 'read' | 'write' | 'delete'

  // Deployment
  fromVersion?: string
  toVersion?: string
  deploymentUrl?: string

  // Config change
  configField?: string
  oldValue?: any
  newValue?: any

  // API call
  endpoint?: string
  method?: string
  statusCode?: number
  responseTime?: string

  // Policy
  policyId?: string
  policyName?: string
  violationType?: string

  // General
  reason?: string
  ipAddress?: string
  userAgent?: string
}

export interface AuditFilter {
  workflowId?: string
  actionType?: AuditActionType
  user?: string
  startDate?: string
  endDate?: string
  severity?: AuditLog['severity']
  keyword?: string
}

export interface AuditSummary {
  total: number
  byActionType: Record<AuditActionType, number>
  byUser: Record<string, number>
  bySeverity: Record<string, number>
  recentLogs: AuditLog[]
}
