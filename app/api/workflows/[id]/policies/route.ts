import { NextResponse } from 'next/server'
import workflowDetails from '@/data/workflow-details.json'
import policies from '@/data/policies.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const detail = workflowDetails[id as keyof typeof workflowDetails]

  if (!detail) {
    return new NextResponse(null, { status: 404 })
  }

  // PolicyAssignment에 Policy 상세 정보 추가
  const enrichedPolicies = detail.policies.map(assignment => {
    const policyDetail = policies.find(p => p.id === assignment.policyId)
    return { ...assignment, policy: policyDetail }
  })

  return NextResponse.json(enrichedPolicies)
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // Mock: 실제로는 DB에 저장
  return NextResponse.json({
    success: true,
    assignment: {
      policyId: body.policyId,
      assignedAt: new Date().toISOString(),
      assignedBy: body.assignedBy,
      status: 'pending_approval',
      approvalRequest: {
        requestedBy: body.assignedBy,
        requestedAt: new Date().toISOString(),
        reason: body.reason || '정책 적용 필요'
      }
    },
    message: '정책 적용이 요청되었습니다. 부서장 승인 대기 중입니다.'
  })
}
