'use client'

import { useState } from 'react'
import { Code, Eye, Database, Plug, TestTube2, Shield, Users, FileText } from 'lucide-react'
import type { WorkflowDetail } from '@/lib/types/workflow'
import { CodeTab } from './tabs/CodeTab'
import { PreviewTab } from './tabs/PreviewTab'
import { DataTab } from './tabs/DataTab'
import { ApiTab } from './tabs/ApiTab'
import { TestTab } from './tabs/TestTab'
import { GuardrailTab } from './tabs/GuardrailTab'
import { PermissionsTab } from './tabs/PermissionsTab'
import { PoliciesTab } from './tabs/PoliciesTab'

type TabType = 'code' | 'preview' | 'data' | 'api' | 'test' | 'guardrail' | 'permissions' | 'policies'

interface WorkspacePanelProps {
  workflowId: string
  workflow: WorkflowDetail
}

export function WorkspacePanel({ workflowId, workflow }: WorkspacePanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('code')

  const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: 'code', label: 'Code', icon: Code },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'data', label: 'Data', icon: Database },
    { id: 'api', label: 'API', icon: Plug },
    { id: 'test', label: 'Test', icon: TestTube2 },
    { id: 'guardrail', label: 'Guardrail', icon: Shield },
    { id: 'permissions', label: 'Permissions', icon: Users },
    { id: 'policies', label: 'Policies', icon: FileText },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Tab Buttons */}
      <div className="border-b flex">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'code' && <CodeTab workflowId={workflowId} />}
        {activeTab === 'preview' && <PreviewTab workflowId={workflowId} />}
        {activeTab === 'data' && <DataTab workflowId={workflowId} />}
        {activeTab === 'api' && <ApiTab workflowId={workflowId} />}
        {activeTab === 'test' && <TestTab workflowId={workflowId} />}
        {activeTab === 'guardrail' && <GuardrailTab workflow={workflow} />}
        {activeTab === 'permissions' && <PermissionsTab workflow={workflow} />}
        {activeTab === 'policies' && <PoliciesTab workflow={workflow} />}
      </div>
    </div>
  )
}
