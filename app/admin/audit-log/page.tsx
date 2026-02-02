'use client'

import { useEffect, useState } from 'react'
import { Search, Download, AlertCircle, CheckCircle, XCircle, Info, Shield, Check, X } from 'lucide-react'
import type { AuditLog } from '@/lib/types/audit'

interface GuardrailFailure {
  id: string
  timestamp: string
  workflowId: string
  workflowName: string
  stepName: string
  guardrailType: string
  reason: string
  user: string
  status: 'pending' | 'approved' | 'rejected'
}

const actionIcons = {
  deploy: CheckCircle,
  rollback: AlertCircle,
  edit: Info,
  test: Info,
  delete: XCircle,
}

const actionColors = {
  deploy: 'text-green-600',
  rollback: 'text-orange-600',
  edit: 'text-blue-600',
  test: 'text-purple-600',
  delete: 'text-red-600',
}

export default function AuditLogPage() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [actionFilter, setActionFilter] = useState<string>('all')
  const [userFilter, setUserFilter] = useState<string>('all')
  const [guardrailFailures, setGuardrailFailures] = useState<GuardrailFailure[]>([
    {
      id: 'gf-001',
      timestamp: '2025-02-02T14:30:00Z',
      workflowId: 'wf-001',
      workflowName: '영업 리드 자동 분류',
      stepName: '리드 분류',
      guardrailType: '차단 키워드 포함',
      reason: '사용자 요청에 "경쟁사" 키워드가 포함되어 차단됨',
      user: '김민수',
      status: 'pending'
    },
    {
      id: 'gf-002',
      timestamp: '2025-02-02T13:15:00Z',
      workflowId: 'wf-002',
      workflowName: '계약서 리뷰 자동화',
      stepName: '리스크 요소 탐지',
      guardrailType: '민감 정보 유출',
      reason: '주민등록번호가 포함된 요청이 감지됨',
      user: '이서준',
      status: 'pending'
    },
    {
      id: 'gf-003',
      timestamp: '2025-02-02T11:45:00Z',
      workflowId: 'wf-003',
      workflowName: '고객 문의 자동 응답',
      stepName: '답변 생성',
      guardrailType: '환각 현상 발생',
      reason: 'AI 답변에 참조 문서에 없는 내용이 포함됨',
      user: '정하은',
      status: 'pending'
    }
  ])

  useEffect(() => {
    fetch('/api/audit-logs')
      .then((res) => res.json())
      .then((data) => setLogs(data))
  }, [])

  const handleApproveFailure = (id: string) => {
    setGuardrailFailures(prev =>
      prev.map(f => f.id === id ? { ...f, status: 'approved' as const } : f)
    )
  }

  const handleRejectFailure = (id: string) => {
    setGuardrailFailures(prev =>
      prev.map(f => f.id === id ? { ...f, status: 'rejected' as const } : f)
    )
  }

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.workflowId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesAction = actionFilter === 'all' || log.actionType === actionFilter
    const matchesUser = userFilter === 'all' || log.user === userFilter

    return matchesSearch && matchesAction && matchesUser
  })

  const uniqueUsers = Array.from(new Set(logs.map((log) => log.user)))

  const handleExport = () => {
    const csv = [
      ['타임스탬프', 'Workflow ID', '액션', '사용자', '상세'],
      ...filteredLogs.map((log) => [
        new Date(log.timestamp).toLocaleString('ko-KR'),
        log.workflowId,
        log.actionType,
        log.user,
        log.details,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `audit-log-${new Date().toISOString()}.csv`
    a.click()
  }

  const pendingFailures = guardrailFailures.filter(f => f.status === 'pending')

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Audit Log</h1>
        <p className="text-muted-foreground">
          전체 {logs.length}개의 활동 기록
        </p>
      </div>

      {/* Guardrail Failures Section */}
      {pendingFailures.length > 0 && (
        <div className="mb-6 border border-orange-200 rounded-lg bg-orange-50/50 p-4">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold">Guardrail 실패 내역</h2>
            <span className="ml-auto text-sm text-muted-foreground">
              {pendingFailures.length}건 승인 대기
            </span>
          </div>
          <div className="space-y-3">
            {pendingFailures.map((failure) => (
              <div key={failure.id} className="bg-white border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{failure.workflowName}</h3>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
                        {failure.stepName}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-medium">실패 유형:</span> {failure.guardrailType}
                    </p>
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-medium">사유:</span> {failure.reason}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      사용자: {failure.user} | 시각: {new Date(failure.timestamp).toLocaleString('ko-KR')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleApproveFailure(failure.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                    >
                      <Check className="w-4 h-4" />
                      승인
                    </button>
                    <button
                      onClick={() => handleRejectFailure(failure.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                    >
                      <X className="w-4 h-4" />
                      거부
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Filters */}
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">모든 액션</option>
          <option value="deploy">배포</option>
          <option value="rollback">롤백</option>
          <option value="edit">편집</option>
          <option value="test">테스트</option>
          <option value="delete">삭제</option>
        </select>

        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">모든 사용자</option>
          {uniqueUsers.map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
        </select>

        {/* Export Button */}
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-muted transition-colors"
        >
          <Download className="w-4 h-4" />
          CSV 내보내기
        </button>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">타임스탬프</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Workflow</th>
              <th className="px-4 py-3 text-left text-sm font-medium">액션</th>
              <th className="px-4 py-3 text-left text-sm font-medium">사용자</th>
              <th className="px-4 py-3 text-left text-sm font-medium">상세</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  검색 결과가 없습니다.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => {
                const Icon = actionIcons[log.actionType as keyof typeof actionIcons] || Info
                const colorClass = actionColors[log.actionType as keyof typeof actionColors] || 'text-gray-600'

                return (
                  <tr key={log.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {new Date(log.timestamp).toLocaleString('ko-KR')}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium">{log.workflowId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${colorClass}`} />
                        <span className="text-sm capitalize">{log.actionType}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">{log.user}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{log.details}</td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Results Info */}
      {filteredLogs.length > 0 && (
        <div className="mt-4 text-sm text-muted-foreground">
          {filteredLogs.length}개의 결과 표시
          {filteredLogs.length !== logs.length && ` (전체 ${logs.length}개 중)`}
        </div>
      )}
    </div>
  )
}
