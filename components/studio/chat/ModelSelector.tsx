'use client'

import { useState } from 'react'
import type { AIModel } from '@/lib/types/chat'

export function ModelSelector() {
  const [selectedModel, setSelectedModel] = useState<AIModel>('gpt-4')

  const models: { value: AIModel; label: string }[] = [
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'claude-3', label: 'Claude 3' },
    { value: 'custom', label: '사내 모델' },
  ]

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium">AI 모델:</label>
      <select
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value as AIModel)}
        className="text-sm rounded-md border border-input bg-background px-3 py-1.5 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {models.map((model) => (
          <option key={model.value} value={model.value}>
            {model.label}
          </option>
        ))}
      </select>
    </div>
  )
}
