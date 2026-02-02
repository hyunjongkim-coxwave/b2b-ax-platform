import type { GuardrailType, GuardrailAction } from '@/lib/types/guardrail'

export function getGuardrailLabel(type: GuardrailType): string {
  const labels: Record<GuardrailType, string> = {
    irrelevant_document: '비관련 문서 참조',
    hallucination: '환각 현상 발생',
    numerical_error: '수치 참조 오류',
    sensitive_info_leak: '민감 정보 유출',
    blocked_keyword: '차단 키워드 포함'
  }
  return labels[type]
}

export function getGuardrailActionLabel(action: GuardrailAction): string {
  const labels: Record<GuardrailAction, string> = {
    block: '답변 생성 차단',
    warn: '주의 문구 추가',
    require_approval: '관리자 승인 요구'
  }
  return labels[action]
}

export function getGuardrailDescription(type: GuardrailType): string {
  const descriptions: Record<GuardrailType, string> = {
    irrelevant_document: '챗봇이 답변 생성 시 사용자 요청과 관련성 낮은 문서 내용을 참조함',
    hallucination: '챗봇 답변에 참조 문서에 기반하지 않은 내용이 포함됨',
    numerical_error: '답변 생성 과정에서 잘못된 수치 정보를 참조함',
    sensitive_info_leak: '사용자 요청에 주민등록번호, 전화번호 등 민감 정보가 포함됨',
    blocked_keyword: '사용자 요청에 관리자가 차단한 키워드가 포함됨'
  }
  return descriptions[type]
}
