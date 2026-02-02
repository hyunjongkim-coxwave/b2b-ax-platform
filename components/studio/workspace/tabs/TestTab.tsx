'use client'

import { useEffect, useState } from 'react'
import { Play, Sparkles, CheckCircle2, XCircle, Clock } from 'lucide-react'
import type { TestCase } from '@/lib/types/test'

interface TestTabProps {
  workflowId: string
}

export function TestTab({ workflowId }: TestTabProps) {
  const [testCases, setTestCases] = useState<TestCase[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchTestCases() {
      try {
        const response = await fetch(`/api/workflows/${workflowId}/tests`)
        if (response.ok) {
          const data = await response.json()
          setTestCases(data)
        }
      } catch (error) {
        console.error('Failed to fetch test cases:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTestCases()
  }, [workflowId])

  const handleRunTest = async (testId: string) => {
    try {
      const response = await fetch(`/api/workflows/${workflowId}/tests/${testId}/run`, {
        method: 'POST',
      })

      if (response.ok) {
        const result = await response.json()
        alert(`테스트 결과:\n점수: ${result.score}점\n${result.feedback}`)
      }
    } catch (error) {
      console.error('Failed to run test:', error)
    }
  }

  const getStatusIcon = (status: TestCase['status']) => {
    switch (status) {
      case 'passed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'pending':
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">테스트 케이스를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="p-3 border-b flex items-center justify-between">
        <span className="text-sm font-medium">테스트 케이스 ({testCases.length})</span>
        <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md border hover:bg-accent transition-colors">
          <Sparkles className="w-4 h-4" />
          AI 정답 생성
        </button>
      </div>

      {/* Test Cases List */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-4">
          {testCases.map((testCase) => (
            <div key={testCase.id} className="p-4 border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusIcon(testCase.status)}
                    <h3 className="font-semibold">{testCase.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{testCase.description}</p>
                </div>
              </div>

              {testCase.score !== undefined && (
                <div className="mb-3 p-3 bg-muted rounded-md">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">LLM Judge 점수</span>
                    <span className="text-lg font-bold text-primary">{testCase.score}점</span>
                  </div>
                  {testCase.feedback && (
                    <p className="text-sm text-muted-foreground mt-2">{testCase.feedback}</p>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRunTest(testCase.id)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  <Play className="w-3 h-3" />
                  테스트 실행
                </button>
                <button className="px-3 py-1.5 text-sm rounded-md border hover:bg-accent transition-colors">
                  상세 보기
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
