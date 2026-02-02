import type { PermissionEntry } from '@/lib/types/workflow'

export function isDuplicatePermission(
  existingPermissions: PermissionEntry[],
  newPermission: Omit<PermissionEntry, 'grantedAt' | 'grantedBy'>
): boolean {
  return existingPermissions.some(
    p => p.type === newPermission.type && p.id === newPermission.id
  )
}

export function formatPermissionEntry(entry: PermissionEntry): string {
  const typeLabel = entry.type === 'department' ? '부서' : '개인'
  return `${entry.name} (${typeLabel})`
}
