import { NextResponse } from 'next/server'
import workflows from '@/data/workflows.json'

export async function GET() {
  return NextResponse.json(workflows)
}
