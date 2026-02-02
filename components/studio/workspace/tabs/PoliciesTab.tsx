'use client'

import { useState, useEffect } from 'react'
import { Plus, CheckCircle, Clock, XCircle, FileText } from 'lucide-react'
import type { WorkflowDetail, PolicyAssignment } from '@/lib/types/workflow'
import type { Policy } from '@/lib/types/governance'

interface PoliciesTabProps {
  workflow: WorkflowDetail
}

interface EnrichedPolicyAssignment extends PolicyAssignment {
  policy?: Policy
}

export function PoliciesTab({ workflow }: PoliciesTabProps) {
  const [allPolicies, setAllPolicies] = useState<Policy[]>([])
  const [assignedPolicies, setAssignedPolicies] = useState<EnrichedPolicyAssignment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 정책 목록 로드
  useEffect(() => {
    const loadPolicies = async () => {
      setIsLoading(true)
      try {
        // Admin Policies 조회
        const policiesRes = await fetch('/api/policies')
        const policiesData = await policiesRes.json()
        setAllPolicies(policiesData)

        // 할당된 정책 조회
        const assignedRes = await fetch(`/api/workflows/${workflow.id}/policies`)
        const assignedData = await assignedRes.json()
        setAssignedPolicies(assignedData)
      } catch (error) {
        console.error('정책 로드 실패:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPolicies()
  }, [workflow.id])

  // 정책 추가 (승인 요청)
  const addPolicy = async (policyId: string) => {
    const reason = prompt('정책 적용 사유를 입력하세요:')
    if (!reason) return

    try {
      const response = await fetch(`/api/workflows/${workflow.id}/policies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          policyId,
          assignedBy: workflow.permissions.owner,
          reason
        })
      })

      const data = await response.json()

      if (response.ok) {
        alert(data.message)
        // 목록 새로고침
        const assignedRes = await fetch(`/api/workflows/${workflow.id}/policies`)
        const assignedData = await assignedRes.json()
        setAssignedPolicies(assignedData)
      } else {
        alert('정책 추가 중 오류가 발생했습니다.')
      }
    } catch (error) {
      console.error('정책 추가 실패:', error)
      alert('정책 추가 중 오류가 발생했습니다.')
    }
  }

  // 승인 상태 뱃지
  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
          <CheckCircle className="w-3 h-3" />
          적용 중
        </span>
      )
    } else if (status === 'pending_approval') {
      return (
        <span className="flex items-center gap-1 text-xs text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
          <Clock className="w-3 h-3" />
          승인 대기
        </span>
      )
    } else {
      return (
        <span className="flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
          <XCircle className="w-3 h-3" />
          거절됨
        </span>
      )
    }
  }

  // 정책 범위 뱃지
  const getScopeBadge = (scope: string) => {
    const labels = {
      all: '전체',
      department: '부서별',
      workflow: 'Workflow별'
    }
    return (
      <span className="text-xs bg-muted px-2 py-1 rounded">
        {labels[scope as keyof typeof labels] || scope}
      </span>
    )
  }

  return (
    <div className="h-full flex flex-col overflow-auto">
      <div className="p-6 max-w-4xl mx-auto w-full space-y-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="w-7 h-7" />
            Policies
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Workflow에 적용되는 거버넌스 정책을 관리합니다
          </p>
        </div>

        {/* 적용된 정책 목록 */}
        <div>
          <h3 className="font-semibold mb-3">적용된 정책 목록</h3>
          {isLoading ? (
            <p className="text-sm text-muted-foreground text-center py-4">로딩 중...</p>
          ) : assignedPolicies.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              적용된 정책이 없습니다.
            </p>
          ) : (
            <div className="space-y-2">
              {assignedPolicies.map((assigned) => (
                <div key={assigned.policyId} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{assigned.policy?.name || '정책 정보 없음'}</h4>
                    {getStatusBadge(assigned.status)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {assigned.policy?.description || '설명 없음'}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-muted-foreground">범위:</span>
                    {assigned.policy?.scope && getScopeBadge(assigned.policy.scope)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    적용일: {new Date(assigned.assignedAt).toLocaleDateString('ko-KR')},
                    적용자: {assigned.assignedBy}
                  </p>
                  {assigned.approvalRequest && (
                    <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                      <p className="font-medium">승인 요청 정보</p>
                      <p>요청자: {assigned.approvalRequest.requestedBy}</p>
                      <p>사유: {assigned.approvalRequest.reason}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 사용 가능한 정책 (Admin Policies) */}
        <div>
          <h3 className="font-semibold mb-3">사용 가능한 정책</h3>
          <p className="text-sm text-muted-foreground mb-3">
            정책을 추가하면 부서장 승인 후 적용됩니다.
          </p>
          {isLoading ? (
            <p className="text-sm text-muted-foreground text-center py-4">로딩 중...</p>
          ) : (
            <div className="space-y-2">
              {allPolicies
                .filter(p => !assignedPolicies.some(a => a.policyId === p.id))
                .map((policy) => (
                  <div key={policy.id} className="p-3 border rounded-lg flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{policy.name}</h4>
                        {getScopeBadge(policy.scope)}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{policy.description}</p>
                      {policy.rules && policy.rules.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          규칙 {policy.rules.length}개
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => addPolicy(policy.id)}
                      className="ml-3 px-3 py-1 text-sm border rounded hover:bg-accent flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      추가
                    </button>
                  </div>
                ))
              }
              {allPolicies.filter(p => !assignedPolicies.some(a => a.policyId === p.id)).length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  추가 가능한 정책이 없습니다.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
