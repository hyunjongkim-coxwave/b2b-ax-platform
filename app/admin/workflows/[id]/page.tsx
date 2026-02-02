'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Calendar, User, Shield, Edit, ChevronDown, ChevronRight } from 'lucide-react'
import { RiskBadge } from '@/components/shared/RiskBadge'
import type { WorkflowDetail } from '@/lib/types/workflow'
import { getGuardrailLabel, getGuardrailActionLabel } from '@/lib/utils/guardrail-helpers'

export default function WorkflowOverviewPage() {
  const params = useParams()
  const workflowId = params.id as string
  const [workflow, setWorkflow] = useState<WorkflowDetail | null>(null)
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetch(`/api/workflows/${workflowId}`)
      .then((res) => res.json())
      .then((data) => setWorkflow(data))
  }, [workflowId])

  const toggleStep = (stepId: string) => {
    const newExpanded = new Set(expandedSteps)
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId)
    } else {
      newExpanded.add(stepId)
    }
    setExpandedSteps(newExpanded)
  }

  if (!workflow) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">로딩 중...</p>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Back Button */}
      <Link
        href="/admin/workflows"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Workflows로 돌아가기
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{workflow.title}</h1>
            <p className="text-muted-foreground">{workflow.description}</p>
          </div>
          <div className="flex items-center gap-3">
            <RiskBadge level={workflow.riskLevel} size="lg" />
            <Link
              href={`/studio/${workflow.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Studio에서 열기
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>{workflow.department}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>최종 수정: {new Date(workflow.lastModified).toLocaleDateString('ko-KR')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>버전: {workflow.version}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">총 실행 횟수</p>
          <p className="text-2xl font-bold">{workflow.stats.totalRuns.toLocaleString()}</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">성공률</p>
          <p className="text-2xl font-bold text-green-600">{workflow.stats.successRate}%</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">평균 응답 시간</p>
          <p className="text-2xl font-bold">{workflow.stats.avgResponseTime}</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">위험 쿼리</p>
          <p className="text-2xl font-bold text-orange-600">{workflow.stats.riskyQueries}</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Purpose & KPI */}
          <div className="border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">목적 및 KPI</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">비즈니스 목적</p>
                <p className="text-sm">{workflow.purpose}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">핵심 지표 (KPI)</p>
                <p className="text-sm">{workflow.kpi}</p>
              </div>
            </div>
          </div>

          {/* Guardrail Settings */}
          <div className="border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Guardrail 설정</h2>
              <Link
                href={`/studio/${workflow.id}?tab=guardrail`}
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                <Edit className="w-4 h-4" />
                Studio에서 수정
              </Link>
            </div>
            <div className="space-y-2">
              {workflow.guardrails && workflow.guardrails.steps.map((stepGuardrail) => {
                const isExpanded = expandedSteps.has(stepGuardrail.stepId)
                const enabledRules = stepGuardrail.rules.filter(r => r.enabled)

                return (
                  <div key={stepGuardrail.stepId} className="border rounded-lg">
                    {/* Step 헤더 */}
                    <button
                      onClick={() => toggleStep(stepGuardrail.stepId)}
                      className="w-full flex items-center justify-between p-3 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        <span className="text-sm font-medium">{stepGuardrail.stepName}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {enabledRules.length}개 활성화
                      </span>
                    </button>

                    {/* Step 콘텐츠 (확장 시 표시) */}
                    {isExpanded && (
                      <div className="p-3 pt-0 space-y-2 border-t">
                        {stepGuardrail.rules.map((rule) => (
                          <div
                            key={rule.type}
                            className={`flex items-center justify-between p-2 rounded ${
                              rule.enabled ? 'bg-green-50 border border-green-200' : 'bg-muted'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={rule.enabled}
                                readOnly
                                className="pointer-events-none"
                              />
                              <span className="text-sm">{getGuardrailLabel(rule.type)}</span>
                            </div>
                            {rule.enabled && (
                              <span className="text-xs bg-white px-2 py-1 rounded border">
                                {getGuardrailActionLabel(rule.action)}
                              </span>
                            )}
                          </div>
                        ))}
                        {stepGuardrail.blockedKeywords.length > 0 && (
                          <div className="mt-2 p-2 bg-orange-50 border border-orange-200 rounded">
                            <p className="text-xs font-medium mb-1">차단 키워드</p>
                            <div className="flex flex-wrap gap-1">
                              {stepGuardrail.blockedKeywords.map((kw) => (
                                <span key={kw.id} className="text-xs bg-white px-2 py-0.5 rounded border">
                                  {kw.keyword}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
              {(!workflow.guardrails || workflow.guardrails.steps.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  설정된 가드레일이 없습니다
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Permissions */}
          <div className="border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">권한 및 접근 제어</h2>
              <Link
                href={`/studio/${workflow.id}?tab=permissions`}
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                <Edit className="w-4 h-4" />
                수정
              </Link>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">소유자</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{workflow.permissions.owner}</p>
                    <p className="text-xs text-muted-foreground">{workflow.department}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">편집 가능</p>
                <div className="flex flex-wrap gap-2">
                  {workflow.permissions.canEdit.map((entry) => (
                    <div key={entry.id} className="px-2 py-1 bg-muted rounded text-xs">
                      {entry.name} {entry.type === 'department' ? '(부서)' : ''}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">조회 가능</p>
                <div className="flex flex-wrap gap-2">
                  {workflow.permissions.canView.map((entry) => (
                    <div key={entry.id} className="px-2 py-1 bg-muted rounded text-xs">
                      {entry.name} {entry.type === 'department' ? '(부서)' : ''}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Version History */}
          <div className="border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">버전 히스토리</h2>
            <div className="space-y-3">
              {workflow.versionHistory?.map((version) => (
                <div key={version.version} className="pb-3 border-b last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">v{version.version}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(version.timestamp).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{version.changes}</p>
                  <p className="text-xs text-muted-foreground mt-1">by {version.author}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Policies */}
          <div className="border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">적용된 정책</h2>
              <Link
                href={`/studio/${workflow.id}?tab=policies`}
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                <Edit className="w-4 h-4" />
                수정
              </Link>
            </div>
            <div className="space-y-2">
              {workflow.policies.map((assignment) => (
                <div
                  key={assignment.policyId}
                  className="flex items-start gap-2 p-2 rounded hover:bg-muted transition-colors"
                >
                  <Shield className="w-4 h-4 mt-0.5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">정책 ID: {assignment.policyId}</p>
                    <p className="text-xs text-muted-foreground">
                      적용일: {new Date(assignment.assignedAt).toLocaleDateString('ko-KR')} |
                      적용자: {assignment.assignedBy} |
                      상태: {assignment.status === 'active' ? '활성' : assignment.status === 'pending_approval' ? '승인 대기' : '거절됨'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
