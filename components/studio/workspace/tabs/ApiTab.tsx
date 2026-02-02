'use client'

import { Play, ToggleLeft, ToggleRight } from 'lucide-react'

interface ApiTabProps {
  workflowId: string
}

export function ApiTab({ workflowId }: ApiTabProps) {
  const apis = [
    {
      id: 'api-1',
      name: 'CRM API',
      endpoint: 'https://api.crm.example.com/leads',
      method: 'GET',
      status: 'active' as const,
    },
    {
      id: 'api-2',
      name: 'Email Service API',
      endpoint: 'https://api.email.example.com/send',
      method: 'POST',
      status: 'active' as const,
    },
    {
      id: 'api-3',
      name: 'GPT-4 API',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      method: 'POST',
      status: 'inactive' as const,
    },
  ]

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-3 border-b">
        <span className="text-sm font-medium">API 관리</span>
      </div>

      {/* API List */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-4">
          {apis.map((api) => (
            <div key={api.id} className="p-4 border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold mb-1">{api.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono">{api.endpoint}</p>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                  {api.status === 'active' ? (
                    <ToggleRight className="w-6 h-6 text-green-600" />
                  ) : (
                    <ToggleLeft className="w-6 h-6" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  {api.method}
                </span>
                <span className={`text-xs ${api.status === 'active' ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {api.status === 'active' ? '✓ 활성' : '○ 비활성'}
                </span>
              </div>

              <div className="mt-3 pt-3 border-t flex items-center gap-2">
                <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md border hover:bg-accent transition-colors">
                  <Play className="w-3 h-3" />
                  테스트 호출
                </button>
                <button className="px-3 py-1.5 text-sm rounded-md hover:bg-accent transition-colors">
                  설정
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
