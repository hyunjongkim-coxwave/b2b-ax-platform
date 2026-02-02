import { NextResponse } from 'next/server'
import auditLogs from '@/data/audit-logs.json'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const workflowId = searchParams.get('workflowId')
  const actionType = searchParams.get('actionType')
  const user = searchParams.get('user')

  let filtered = auditLogs

  if (workflowId) {
    filtered = filtered.filter(log => log.workflowId === workflowId)
  }
  if (actionType) {
    filtered = filtered.filter(log => log.actionType === actionType)
  }
  if (user) {
    filtered = filtered.filter(log => log.user === user)
  }

  return NextResponse.json(filtered)
}
