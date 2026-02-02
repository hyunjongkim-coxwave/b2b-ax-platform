'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, ChevronRight, Shield, Plus, Trash2, Save } from 'lucide-react'
import type { WorkflowDetail } from '@/lib/types/workflow'
import type { StepGuardrail, GuardrailRule, BlockedKeyword, GuardrailType, GuardrailAction } from '@/lib/types/guardrail'
import { getGuardrailLabel, getGuardrailActionLabel, getGuardrailDescription } from '@/lib/utils/guardrail-helpers'

interface GuardrailTabProps {
  workflow: WorkflowDetail
}

export function GuardrailTab({ workflow }: GuardrailTabProps) {
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set())
  const [stepGuardrails, setStepGuardrails] = useState<StepGuardrail[]>([])
  const [globalKeywords, setGlobalKeywords] = useState<BlockedKeyword[]>([])
  const [isSaving, setIsSaving] = useState(false)

  // 데이터 로드
  useEffect(() => {
    if (workflow.guardrails) {
      setStepGuardrails(workflow.guardrails.steps)
      setGlobalKeywords(workflow.guardrails.globalBlockedKeywords)
    }
  }, [workflow])

  // 아코디언 토글
  const toggleStep = (stepId: string) => {
    const newExpanded = new Set(expandedSteps)
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId)
    } else {
      newExpanded.add(stepId)
    }
    setExpandedSteps(newExpanded)
  }

  // 가드레일 규칙 업데이트
  const updateRule = (stepId: string, ruleType: GuardrailType, updates: Partial<GuardrailRule>) => {
    setStepGuardrails(prev =>
      prev.map(sg =>
        sg.stepId === stepId
          ? {
              ...sg,
              rules: sg.rules.map(rule =>
                rule.type === ruleType ? { ...rule, ...updates } : rule
              )
            }
          : sg
      )
    )
  }

  // 키워드 추가
  const addKeyword = (stepId: string, keyword: string) => {
    if (!keyword.trim()) return

    const newKeyword: BlockedKeyword = {
      id: `kw-${Date.now()}`,
      keyword: keyword.trim(),
      caseSensitive: false,
      createdBy: workflow.permissions.owner,
      createdAt: new Date().toISOString()
    }

    setStepGuardrails(prev =>
      prev.map(sg =>
        sg.stepId === stepId
          ? { ...sg, blockedKeywords: [...sg.blockedKeywords, newKeyword] }
          : sg
      )
    )
  }

  // 키워드 삭제
  const removeKeyword = (stepId: string, keywordId: string) => {
    setStepGuardrails(prev =>
      prev.map(sg =>
        sg.stepId === stepId
          ? { ...sg, blockedKeywords: sg.blockedKeywords.filter(kw => kw.id !== keywordId) }
          : sg
      )
    )
  }

  // 전역 키워드 추가
  const addGlobalKeyword = (keyword: string) => {
    if (!keyword.trim()) return

    const newKeyword: BlockedKeyword = {
      id: `gkw-${Date.now()}`,
      keyword: keyword.trim(),
      caseSensitive: false,
      createdBy: workflow.permissions.owner,
      createdAt: new Date().toISOString()
    }

    setGlobalKeywords(prev => [...prev, newKeyword])
  }

  // 전역 키워드 삭제
  const removeGlobalKeyword = (keywordId: string) => {
    setGlobalKeywords(prev => prev.filter(kw => kw.id !== keywordId))
  }

  // 저장
  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch(`/api/workflows/${workflow.id}/guardrails`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          steps: stepGuardrails,
          globalBlockedKeywords: globalKeywords
        })
      })

      if (response.ok) {
        alert('Guardrail 설정이 저장되었습니다.')
      } else {
        alert('저장 중 오류가 발생했습니다.')
      }
    } catch (error) {
      console.error('저장 실패:', error)
      alert('저장 중 오류가 발생했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="h-full flex flex-col overflow-auto">
      <div className="p-6 max-w-4xl mx-auto w-full space-y-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Guardrail 설정</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Step별로 가드레일을 설정하여 AI 답변 품질을 제어합니다
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? '저장 중...' : '저장'}
          </button>
        </div>

        {/* Step별 가드레일 */}
        {workflow.steps.map((step) => {
          const isExpanded = expandedSteps.has(step.id)
          const guardrail = stepGuardrails.find(g => g.stepId === step.id)

          return (
            <div key={step.id} className="border rounded-lg">
              {/* Step 헤더 (클릭 시 확장/축소) */}
              <button
                onClick={() => toggleStep(step.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                  <div className="text-left">
                    <h3 className="font-semibold">Step {step.order}: {step.name}</h3>
                    {step.description && (
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    )}
                  </div>
                </div>
                {guardrail && (
                  <span className="text-xs text-muted-foreground">
                    {guardrail.rules.filter(r => r.enabled).length}개 활성화
                  </span>
                )}
              </button>

              {/* Step 콘텐츠 (확장 시 표시) */}
              {isExpanded && guardrail && (
                <div className="p-4 pt-0 space-y-3 border-t">
                  {/* 5가지 가드레일 옵션 */}
                  {guardrail.rules.map((rule) => (
                    <div key={rule.type} className="p-3 border rounded-md">
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={rule.enabled}
                          onChange={(e) => updateRule(step.id, rule.type, { enabled: e.target.checked })}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{getGuardrailLabel(rule.type)}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">
                            {getGuardrailDescription(rule.type)}
                          </p>
                          {rule.enabled && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs">조치:</span>
                              <select
                                value={rule.action}
                                onChange={(e) => updateRule(step.id, rule.type, { action: e.target.value as GuardrailAction })}
                                className="text-xs border rounded px-2 py-1"
                              >
                                <option value="block">{getGuardrailActionLabel('block')}</option>
                                <option value="warn">{getGuardrailActionLabel('warn')}</option>
                                <option value="require_approval">{getGuardrailActionLabel('require_approval')}</option>
                              </select>
                            </div>
                          )}

                          {/* 차단 키워드 관리 (blocked_keyword 타입인 경우) */}
                          {rule.type === 'blocked_keyword' && rule.enabled && (
                            <div className="mt-3 p-2 bg-muted/50 rounded">
                              <p className="text-xs font-medium mb-2">차단 키워드 목록</p>
                              <div className="space-y-1 mb-2">
                                {guardrail.blockedKeywords.map((kw) => (
                                  <div key={kw.id} className="flex items-center justify-between text-xs">
                                    <span>• {kw.keyword}</span>
                                    <button
                                      onClick={() => removeKeyword(step.id, kw.id)}
                                      className="text-red-600 hover:text-red-800"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  placeholder="키워드 입력"
                                  className="flex-1 text-xs border rounded px-2 py-1"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      addKeyword(step.id, e.currentTarget.value)
                                      e.currentTarget.value = ''
                                    }
                                  }}
                                />
                                <button
                                  onClick={(e) => {
                                    const input = e.currentTarget.previousElementSibling as HTMLInputElement
                                    if (input) {
                                      addKeyword(step.id, input.value)
                                      input.value = ''
                                    }
                                  }}
                                  className="text-xs px-2 py-1 border rounded hover:bg-accent"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        {/* 전역 차단 키워드 */}
        <div className="border rounded-lg p-4 mt-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            전역 차단 키워드 (모든 Step 적용)
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            모든 Step에 공통으로 적용되는 차단 키워드를 관리합니다.
          </p>
          <div className="space-y-2 mb-3">
            {globalKeywords.map((kw) => (
              <div key={kw.id} className="flex items-center justify-between p-2 border rounded">
                <span className="text-sm">• {kw.keyword}</span>
                <button
                  onClick={() => removeGlobalKeyword(kw.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {globalKeywords.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                전역 차단 키워드가 없습니다.
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="전역 키워드 입력"
              className="flex-1 text-sm border rounded px-3 py-2"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addGlobalKeyword(e.currentTarget.value)
                  e.currentTarget.value = ''
                }
              }}
            />
            <button
              onClick={(e) => {
                const input = e.currentTarget.previousElementSibling as HTMLInputElement
                if (input) {
                  addGlobalKeyword(input.value)
                  input.value = ''
                }
              }}
              className="px-4 py-2 border rounded hover:bg-accent flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              추가
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
