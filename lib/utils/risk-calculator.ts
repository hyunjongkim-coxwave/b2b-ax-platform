import type { RiskLevel, GovernanceAttributes } from '../types/workflow'

/**
 * Governance 속성을 기반으로 위험 등급을 자동 계산
 *
 * 고위험 (🔴): 아래 중 하나 이상 해당
 *   - 데이터 민감도 = 높음
 *   - PII 데이터 접근 = 있음
 *   - 쿼리 유형 = 삭제 포함
 *   - 자동 승인 포함 = 포함 AND 외부 연동 = 있음
 *
 * 중위험 (🟡): 고위험 아니면서 아래 중 하나 이상 해당
 *   - 데이터 민감도 = 보통
 *   - 외부 연동 = 있음
 *   - 쿼리 유형 = 수정 포함
 *   - 자동 승인 포함 = 포함
 *
 * 저위험 (🟢): 위 조건 모두 해당 없음
 */
export function calculateRiskLevel(attributes: GovernanceAttributes): RiskLevel {
  // 고위험 체크
  const isHighRisk =
    attributes.dataSensitivity === 'high' ||
    attributes.hasPiiAccess ||
    attributes.queryType === 'delete' ||
    (attributes.hasAutoApproval && attributes.hasExternalIntegration)

  if (isHighRisk) {
    return 'high'
  }

  // 중위험 체크
  const isMediumRisk =
    attributes.dataSensitivity === 'medium' ||
    attributes.hasExternalIntegration ||
    attributes.queryType === 'write' ||
    attributes.hasAutoApproval

  if (isMediumRisk) {
    return 'medium'
  }

  // 저위험
  return 'low'
}

/**
 * 위험 등급에 대응하는 색상 반환
 */
export function getRiskLevelColor(level: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    low: 'text-green-600 bg-green-50',
    medium: 'text-yellow-600 bg-yellow-50',
    high: 'text-red-600 bg-red-50',
  }

  return colors[level]
}

/**
 * 위험 등급에 대응하는 아이콘 이모지 반환
 */
export function getRiskLevelIcon(level: RiskLevel): string {
  const icons: Record<RiskLevel, string> = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
  }

  return icons[level]
}

/**
 * 위험 등급에 대응하는 라벨 반환
 */
export function getRiskLevelLabel(level: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    low: '저위험',
    medium: '중위험',
    high: '고위험',
  }

  return labels[level]
}

/**
 * 위험 등급에 대응하는 설명 반환
 */
export function getRiskLevelDescription(level: RiskLevel): string {
  const descriptions: Record<RiskLevel, string> = {
    low: '안전한 수준입니다. 일반적인 검토 프로세스로 진행 가능합니다.',
    medium: '주의가 필요합니다. 추가 검토를 권장합니다.',
    high: '높은 주의가 필요합니다. 승인 프로세스를 거쳐야 합니다.',
  }

  return descriptions[level]
}

/**
 * 위험 등급에 따른 필요 승인 단계 반환
 */
export function getRequiredApprovalSteps(level: RiskLevel): string[] {
  const steps: Record<RiskLevel, string[]> = {
    low: ['제작자 검토'],
    medium: ['제작자 검토', '팀장 승인'],
    high: ['제작자 검토', '팀장 승인', '부서장 승인'],
  }

  return steps[level]
}
