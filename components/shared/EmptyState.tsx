import { FileQuestion, Search, Inbox } from 'lucide-react'
import { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: 'file' | 'search' | 'inbox' | 'custom'
  customIcon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({
  icon = 'inbox',
  customIcon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const icons = {
    file: <FileQuestion className="w-12 h-12" />,
    search: <Search className="w-12 h-12" />,
    inbox: <Inbox className="w-12 h-12" />,
    custom: customIcon,
  }

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className || ''}`}>
      <div className="text-muted-foreground mb-4">{icons[icon]}</div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-md mb-4">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
