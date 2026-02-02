import { NextResponse } from 'next/server'
import workflowDetails from '@/data/workflow-details.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const detail = workflowDetails[id as keyof typeof workflowDetails]

  if (!detail?.guardrails) {
    return new NextResponse(null, { status: 404 })
  }

  return NextResponse.json(detail.guardrails)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // Mock: 실제로는 DB 업데이트
  return NextResponse.json({
    success: true,
    message: 'Guardrail 설정이 저장되었습니다.'
  })
}
