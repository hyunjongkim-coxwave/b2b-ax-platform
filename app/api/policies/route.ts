import { NextResponse } from 'next/server'
import policies from '@/data/policies.json'

export async function GET() {
  return NextResponse.json(policies)
}

export async function POST(request: Request) {
  const body = await request.json()

  return NextResponse.json({
    success: true,
    id: `pol-${Date.now()}`,
    message: '정책이 성공적으로 저장되었습니다.'
  })
}
