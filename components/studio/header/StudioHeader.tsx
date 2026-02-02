'use client'

import { Save, History, Rocket, Settings } from 'lucide-react'
import type { WorkflowDetail } from '@/lib/types/workflow'
import { RiskBadge } from '@/components/shared/RiskBadge'

interface StudioHeaderProps {
  workflow: WorkflowDetail
}

export function StudioHeader({ workflow }: StudioHeaderProps) {
  const handleSave = () => {
    // TODO: 저장 기능 구현
    alert('Workflow가 저장되었습니다.')
  }

  const handleVersionHistory = () => {
    // TODO: 버전 히스토리 모달
    alert('버전 히스토리')
  }

  const handleDeploy = () => {
    // TODO: 배포 모달
    alert('배포 설정')
  }

  const handleSettings = () => {
    // TODO: 설정 모달
    alert('설정')
  }

  return (
    <header className="h-16 border-b flex items-center justify-between px-6 bg-background">
      {/* Left: Title & Risk Badge */}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">{workflow.title}</h1>
        <RiskBadge level={workflow.riskLevel} size="sm" />
        <span className="text-sm text-muted-foreground">v{workflow.version}</span>
      </div>

      {/* Right: Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-accent transition-colors"
        >
          <Save className="w-4 h-4" />
          저장
        </button>

        <button
          onClick={handleVersionHistory}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-accent transition-colors"
        >
          <History className="w-4 h-4" />
          버전 히스토리
        </button>

        <button
          onClick={handleDeploy}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          <Rocket className="w-4 h-4" />
          배포
        </button>

        <button
          onClick={handleSettings}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-accent transition-colors"
        >
          <Settings className="w-4 h-4" />
          설정
        </button>
      </div>
    </header>
  )
}
