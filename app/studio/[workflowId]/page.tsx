'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { StudioHeader } from '@/components/studio/header/StudioHeader'
import { ChatPanel } from '@/components/studio/chat/ChatPanel'
import { WorkspacePanel } from '@/components/studio/workspace/WorkspacePanel'
import type { WorkflowDetail } from '@/lib/types/workflow'

export default function StudioPage() {
  const params = useParams()
  const workflowId = params.workflowId as string
  const [workflow, setWorkflow] = useState<WorkflowDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchWorkflow() {
      try {
        const response = await fetch(`/api/workflows/${workflowId}`)
        if (response.ok) {
          const data = await response.json()
          setWorkflow(data)
        }
      } catch (error) {
        console.error('Failed to fetch workflow:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchWorkflow()
  }, [workflowId])

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Workflow를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  if (!workflow) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Workflow를 찾을 수 없습니다</h2>
          <p className="text-muted-foreground">ID: {workflowId}</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Header */}
      <StudioHeader workflow={workflow} />

      {/* Main Content: Chat Panel (Left) + Workspace Panel (Right) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Panel - 40% */}
        <div className="w-2/5 border-r flex flex-col">
          <ChatPanel workflowId={workflowId} />
        </div>

        {/* Workspace Panel - 60% */}
        <div className="w-3/5 flex flex-col">
          <WorkspacePanel workflowId={workflowId} workflow={workflow} />
        </div>
      </div>
    </>
  )
}
