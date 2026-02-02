import Link from 'next/link'
import { Calendar, User } from 'lucide-react'
import { RiskBadge } from '@/components/shared/RiskBadge'
import type { Workflow } from '@/lib/types/workflow'

interface WorkflowCardProps {
  workflow: Workflow
}

export function WorkflowCard({ workflow }: WorkflowCardProps) {
  return (
    <Link href={`/admin/workflows/${workflow.id}`}>
      <div className="border rounded-lg p-4 hover:border-primary transition-colors cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{workflow.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {workflow.description}
            </p>
          </div>
          <RiskBadge level={workflow.riskLevel} size="sm" />
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{workflow.department}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{new Date(workflow.lastModified).toLocaleDateString('ko-KR')}</span>
          </div>
          <div className={`px-2 py-0.5 rounded text-xs font-medium ${
            workflow.status === 'active'
              ? 'bg-green-100 text-green-800'
              : workflow.status === 'draft'
              ? 'bg-gray-100 text-gray-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {workflow.status === 'active' ? '활성' : workflow.status === 'draft' ? '초안' : '비활성'}
          </div>
        </div>
      </div>
    </Link>
  )
}
