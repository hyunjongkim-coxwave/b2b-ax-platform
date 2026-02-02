'use client'

import { RefreshCw } from 'lucide-react'

interface PreviewTabProps {
  workflowId: string
}

export function PreviewTab({ workflowId }: PreviewTabProps) {
  const handleRefresh = () => {
    alert('미리보기 새로고침')
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-3 border-b flex items-center justify-between">
        <span className="text-sm font-medium">Workflow UI 미리보기</span>
        <button
          onClick={handleRefresh}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-accent transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          새로고침
        </button>
      </div>

      {/* Preview Content */}
      <div className="flex-1 p-6 overflow-auto bg-muted/20">
        <div className="max-w-2xl mx-auto bg-background rounded-lg border p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">영업 리드 자동 분류</h2>
          <p className="text-sm text-muted-foreground mb-6">
            신규 리드를 입력하면 AI가 자동으로 분류하고 우선순위를 부여합니다.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">회사명</label>
              <input
                type="text"
                placeholder="회사명을 입력하세요"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">업종</label>
              <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>IT</option>
                <option>제조</option>
                <option>유통</option>
                <option>금융</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">예상 거래액</label>
              <input
                type="number"
                placeholder="금액을 입력하세요"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <button className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors">
              분류 시작
            </button>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-md">
            <h3 className="text-sm font-semibold mb-2">분류 결과</h3>
            <div className="text-sm space-y-1">
              <p>카테고리: <span className="font-medium text-green-600">Hot</span></p>
              <p>우선순위: <span className="font-medium">95점</span></p>
              <p>담당자: <span className="font-medium">박지영</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
