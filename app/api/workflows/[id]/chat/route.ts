import { NextResponse } from 'next/server'
import chatMessages from '@/data/chat-messages.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const messages = chatMessages[id as keyof typeof chatMessages] || []
  return NextResponse.json(messages)
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  // 더미 AI 응답 생성
  const responses = [
    '네, 이해했습니다. 해당 작업을 진행하겠습니다.',
    '좋은 아이디어입니다! 다음과 같이 구현할 수 있습니다.',
    '요청하신 내용을 분석했습니다. 몇 가지 제안사항이 있습니다.',
    '해당 기능을 추가하겠습니다. Preview 탭에서 결과를 확인하실 수 있습니다.',
    '변경사항이 적용되었습니다. 다음 단계를 진행하시겠습니까?',
  ]

  const aiResponse = {
    id: `msg-${Date.now()}`,
    workflowId: id,
    role: 'assistant',
    type: 'text',
    content: responses[Math.floor(Math.random() * responses.length)],
    timestamp: new Date().toISOString()
  }

  return NextResponse.json(aiResponse)
}
