'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'

interface CodeTabProps {
  workflowId: string
}

export function CodeTab({ workflowId }: CodeTabProps) {
  const [code, setCode] = useState(`import requests
from typing import List, Dict

def fetch_leads() -> List[Dict]:
    """CRM에서 신규 리드 데이터 조회"""
    response = requests.get(
        'https://api.crm.example.com/leads',
        headers={'Authorization': 'Bearer \${CRM_API_KEY}'},
        params={'status': 'new', 'limit': 100}
    )

    if response.status_code == 200:
        return response.json()['data']
    else:
        raise Exception(f'CRM API 호출 실패: {response.status_code}')

# 테스트 실행
leads = fetch_leads()
print(f'총 {len(leads)}개의 신규 리드를 조회했습니다.')`)

  const handleRun = () => {
    alert('코드 실행 시뮬레이션')
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-3 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">main.py</span>
          <span className="text-xs text-muted-foreground">Python</span>
        </div>
        <button
          onClick={handleRun}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          <Play className="w-4 h-4" />
          실행
        </button>
      </div>

      {/* Code Editor (Simple Textarea for now) */}
      <div className="flex-1 p-4">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-full font-mono text-sm bg-muted p-4 rounded-md border resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          spellCheck={false}
        />
      </div>

      {/* Info */}
      <div className="p-3 bg-muted/50 border-t text-xs text-muted-foreground">
        💡 Tip: Monaco Editor 통합으로 더 나은 편집 경험을 제공할 예정입니다.
      </div>
    </div>
  )
}
