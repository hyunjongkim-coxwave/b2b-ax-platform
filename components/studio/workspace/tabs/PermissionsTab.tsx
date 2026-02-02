'use client'

import { useState, useEffect } from 'react'
import { Users, UserPlus, Trash2, Save } from 'lucide-react'
import type { WorkflowDetail, WorkflowPermissions, PermissionEntry, Department } from '@/lib/types/workflow'
import { isDuplicatePermission, formatPermissionEntry } from '@/lib/utils/permission-helpers'

interface PermissionsTabProps {
  workflow: WorkflowDetail
}

export function PermissionsTab({ workflow }: PermissionsTabProps) {
  const [permissions, setPermissions] = useState<WorkflowPermissions>(workflow.permissions)
  const [departments, setDepartments] = useState<Department[]>([])
  const [selectedDept, setSelectedDept] = useState<string>('')
  const [selectedMember, setSelectedMember] = useState<string>('')
  const [isSaving, setIsSaving] = useState(false)

  // 부서 목록 로드
  useEffect(() => {
    fetch('/api/departments')
      .then(res => res.json())
      .then(data => setDepartments(data))
      .catch(error => console.error('부서 목록 로드 실패:', error))
  }, [])

  // 권한 추가
  const addPermission = (type: 'canEdit' | 'canView', entry: PermissionEntry) => {
    if (isDuplicatePermission(permissions[type], entry)) {
      alert('이미 추가된 권한입니다.')
      return
    }
    setPermissions({
      ...permissions,
      [type]: [...permissions[type], entry]
    })
  }

  // 권한 제거
  const removePermission = (type: 'canEdit' | 'canView', id: string) => {
    setPermissions({
      ...permissions,
      [type]: permissions[type].filter(p => p.id !== id)
    })
  }

  // 저장
  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch(`/api/workflows/${workflow.id}/permissions`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(permissions)
      })

      if (response.ok) {
        alert('권한 설정이 저장되었습니다.')
      } else {
        alert('저장 중 오류가 발생했습니다.')
      }
    } catch (error) {
      console.error('저장 실패:', error)
      alert('저장 중 오류가 발생했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  const renderPermissionSection = (type: 'canEdit' | 'canView', title: string, description: string) => (
    <div className="border rounded-lg p-4">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      {/* 권한 추가 폼 */}
      <div className="space-y-3 mb-4 p-3 bg-muted/30 rounded">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium">부서</label>
            <select
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value)
                setSelectedMember('')
              }}
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
            >
              <option value="">선택하세요</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium">구성원</label>
            <select
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
              disabled={!selectedDept}
            >
              <option value="">선택하세요</option>
              <option value="__ALL__">전체</option>
              {selectedDept && departments
                .find(d => d.id === selectedDept)
                ?.members.map(member => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))
              }
            </select>
          </div>
        </div>
        <button
          onClick={() => {
            if (!selectedDept || !selectedMember) {
              alert('부서와 구성원을 모두 선택해주세요.')
              return
            }

            if (selectedMember === '__ALL__') {
              // 부서 전체 추가
              const dept = departments.find(d => d.id === selectedDept)!
              addPermission(type, {
                type: 'department',
                id: dept.id,
                name: dept.name,
                grantedAt: new Date().toISOString(),
                grantedBy: workflow.permissions.owner
              })
            } else {
              // 개별 구성원 추가
              const dept = departments.find(d => d.id === selectedDept)!
              const member = dept.members.find(m => m.id === selectedMember)!
              addPermission(type, {
                type: 'user',
                id: member.id,
                name: member.name,
                grantedAt: new Date().toISOString(),
                grantedBy: workflow.permissions.owner
              })
            }

            setSelectedDept('')
            setSelectedMember('')
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 border rounded hover:bg-accent"
        >
          <UserPlus className="w-4 h-4" />
          권한 추가
        </button>
      </div>

      {/* 권한 목록 */}
      <div className="space-y-2">
        {permissions[type].length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            부여된 권한이 없습니다.
          </p>
        )}
        {permissions[type].map((entry) => (
          <div key={entry.id} className="flex items-center justify-between p-3 border rounded">
            <div>
              <p className="text-sm font-medium">{formatPermissionEntry(entry)}</p>
              <p className="text-xs text-muted-foreground">
                부여: {new Date(entry.grantedAt).toLocaleDateString('ko-KR')},
                부여자: {entry.grantedBy}
              </p>
            </div>
            <button
              onClick={() => removePermission(type, entry.id)}
              className="text-red-600 hover:text-red-800"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="h-full flex flex-col overflow-auto">
      <div className="p-6 max-w-4xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Users className="w-7 h-7" />
              권한 관리
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Workflow에 대한 조회 및 편집 권한을 관리합니다
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? '저장 중...' : '저장'}
          </button>
        </div>

        {/* Owner 정보 */}
        <div className="border rounded-lg p-4 bg-muted/30">
          <h3 className="font-semibold mb-2">소유자 (Owner)</h3>
          <p className="text-sm">{workflow.permissions.owner}</p>
          <p className="text-xs text-muted-foreground mt-1">
            소유자는 모든 권한을 가지며 변경할 수 없습니다.
          </p>
        </div>

        {renderPermissionSection('canView', '조회 권한 (canView)', 'Workflow를 조회할 수 있는 권한입니다.')}
        {renderPermissionSection('canEdit', '편집 권한 (canEdit)', 'Workflow를 수정할 수 있는 권한입니다.')}
      </div>
    </div>
  )
}
