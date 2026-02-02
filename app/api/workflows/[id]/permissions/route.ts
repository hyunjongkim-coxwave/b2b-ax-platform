import { NextResponse } from 'next/server'
import workflowDetails from '@/data/workflow-details.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const detail = workflowDetails[id as keyof typeof workflowDetails]

  if (!detail?.permissions) {
    return new NextResponse(null, { status: 404 })
  }

  return NextResponse.json(detail.permissions)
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
    message: '권한 설정이 저장되었습니다.'
  })
}
