import { NextResponse } from 'next/server'
import testCases from '@/data/test-cases.json'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const tests = testCases[id as keyof typeof testCases] || []
  return NextResponse.json(tests)
}
