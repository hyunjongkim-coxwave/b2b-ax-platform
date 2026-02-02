import Link from 'next/link'
import { RiskBadge } from '@/components/shared/RiskBadge'
import type { Workflow } from '@/lib/types/workflow'

interface WorkflowTableProps {
  workflows: Workflow[]
}

export function WorkflowTable({ workflows }: WorkflowTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-medium">제목</th>
            <th className="px-4 py-3 text-left text-sm font-medium">부서</th>
            <th className="px-4 py-3 text-left text-sm font-medium">위험 등급</th>
            <th className="px-4 py-3 text-left text-sm font-medium">상태</th>
            <th className="px-4 py-3 text-left text-sm font-medium">마지막 수정</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {workflows.map((workflow) => (
            <tr
              key={workflow.id}
              className="hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => window.location.href = `/admin/workflows/${workflow.id}`}
            >
              <td className="px-4 py-3">
                <Link href={`/admin/workflows/${workflow.id}`} className="font-medium hover:text-primary">
                  {workflow.title}
                </Link>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {workflow.description}
                </p>
              </td>
              <td className="px-4 py-3 text-sm">{workflow.department}</td>
              <td className="px-4 py-3">
                <RiskBadge level={workflow.riskLevel} size="sm" />
              </td>
              <td className="px-4 py-3">
                <div className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                  workflow.status === 'active'
                    ? 'bg-green-100 text-green-800'
                    : workflow.status === 'draft'
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {workflow.status === 'active' ? '활성' : workflow.status === 'draft' ? '초안' : '비활성'}
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-muted-foreground">
                {new Date(workflow.lastModified).toLocaleDateString('ko-KR')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
