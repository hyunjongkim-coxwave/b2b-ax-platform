'use client'

import { Database, ArrowRight } from 'lucide-react'

interface DataTabProps {
  workflowId: string
}

export function DataTab({ workflowId }: DataTabProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-3 border-b">
        <span className="text-sm font-medium">데이터 입출력 설정</span>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Input Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Input 설정</h3>
            <div className="space-y-3">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Database className="w-5 h-5 text-primary" />
                  <span className="font-medium">CRM API</span>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">연결됨</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  엔드포인트: https://api.crm.example.com/leads
                </p>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Database className="w-5 h-5 text-primary" />
                  <span className="font-medium">영업 스프레드시트</span>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">연결됨</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  파일: sales_leads.xlsx (Sheet1)
                </p>
              </div>
            </div>
          </div>

          {/* Flow Visualization */}
          <div className="flex items-center justify-center py-4">
            <ArrowRight className="w-6 h-6 text-muted-foreground" />
          </div>

          {/* Output Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Output 설정</h3>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <Database className="w-5 h-5 text-primary" />
                <span className="font-medium">CRM 데이터베이스</span>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">자동 저장</span>
              </div>
              <p className="text-sm text-muted-foreground">
                테이블: classified_leads (자동 업데이트)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
