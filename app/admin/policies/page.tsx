'use client'

import { useEffect, useState } from 'react'
import { Shield, Plus, Edit, Trash2 } from 'lucide-react'

interface Policy {
  id: string
  name: string
  description: string
  category: string
  rules: string[]
  createdAt: string
}

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([])

  useEffect(() => {
    fetch('/api/policies')
      .then((res) => res.json())
      .then((data) => setPolicies(data))
  }, [])

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Policies</h1>
          <p className="text-muted-foreground">
            정책 템플릿 관리 ({policies.length}개)
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          새 정책 만들기
        </button>
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {policies.map((policy) => (
          <div key={policy.id} className="border rounded-lg p-6 hover:border-primary transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{policy.name}</h3>
                  <p className="text-xs text-muted-foreground">{policy.category}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-1 hover:bg-muted rounded">
                  <Edit className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-1 hover:bg-muted rounded">
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{policy.description}</p>

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">규칙:</p>
              <ul className="space-y-1">
                {policy.rules.map((rule, index) => (
                  <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                생성일: {new Date(policy.createdAt).toLocaleDateString('ko-KR')}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {policies.length === 0 && (
        <div className="text-center py-12">
          <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">등록된 정책이 없습니다.</p>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" />
            첫 번째 정책 만들기
          </button>
        </div>
      )}
    </div>
  )
}
