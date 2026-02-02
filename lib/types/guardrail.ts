// Guardrail 관련 타입 정의

export type GuardrailType =
  | 'irrelevant_document'      // 비관련 문서 참조
  | 'hallucination'             // 환각 현상 발생
  | 'numerical_error'           // 수치 참조 오류
  | 'sensitive_info_leak'       // 민감 정보 유출
  | 'blocked_keyword'           // 차단 키워드 포함

export type GuardrailAction =
  | 'block'                     // 답변 생성 차단
  | 'warn'                      // 주의 문구 추가
  | 'require_approval'          // 관리자 승인 요구

export interface GuardrailRule {
  type: GuardrailType
  enabled: boolean
  action: GuardrailAction
  threshold?: number            // 선택적: 탐지 임계값 (0-1)
}

export interface BlockedKeyword {
  id: string
  keyword: string
  caseSensitive: boolean
  createdBy: string
  createdAt: string
}

export interface StepGuardrail {
  stepId: string
  stepName: string
  rules: GuardrailRule[]
  blockedKeywords: BlockedKeyword[]
}

export interface WorkflowGuardrails {
  steps: StepGuardrail[]
  globalBlockedKeywords: BlockedKeyword[]  // 모든 Step에 적용되는 키워드
}
