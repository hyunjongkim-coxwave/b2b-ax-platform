export function ContextBar() {
  // TODO: 실제 컨텍스트 상태 관리
  const changes = [
    { type: 'code', description: 'Code 변경 감지됨', timestamp: new Date().toISOString() },
  ]

  if (changes.length === 0) {
    return null
  }

  return (
    <div className="px-4 py-2 bg-blue-50 border-b border-blue-200">
      <div className="flex items-center gap-2 text-sm text-blue-700">
        <span className="font-medium">⚡ 컨텍스트:</span>
        <span>{changes[0].description}</span>
      </div>
    </div>
  )
}
