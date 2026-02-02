import { NextResponse } from 'next/server'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string; testId: string }> }
) {
  const { testId } = await params
  const feedbacks = [
    '전반적으로 우수한 성능을 보입니다.',
    '정확도가 높으나 일부 엣지 케이스에서 개선이 필요합니다.',
    '기대한 결과와 일치합니다.',
    '우선순위 점수가 예상보다 약간 낮지만 허용 범위 내입니다.',
    '분류 정확도가 우수합니다.',
  ]

  const result = {
    testCaseId: testId,
    passed: Math.random() > 0.3,
    score: Math.floor(Math.random() * 30) + 70,
    accuracy: Math.random() * 0.2 + 0.8,
    consistency: Math.random() * 0.2 + 0.8,
    feedback: feedbacks[Math.floor(Math.random() * feedbacks.length)],
    timestamp: new Date().toISOString()
  }

  return NextResponse.json(result)
}
