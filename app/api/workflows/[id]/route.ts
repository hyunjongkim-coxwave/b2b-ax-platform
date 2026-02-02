import { NextResponse } from 'next/server'
import workflowDetails from '@/data/workflow-details.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const detail = workflowDetails[id as keyof typeof workflowDetails]

  if (!detail) {
    return new NextResponse(null, { status: 404 })
  }

  return NextResponse.json(detail)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  return NextResponse.json({
    success: true,
    id: id,
    message: 'Workflow가 성공적으로 저장되었습니다.'
  })
}
