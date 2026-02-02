import type { RiskLevel } from '@/lib/types/workflow'
import { getRiskLevelColor, getRiskLevelIcon, getRiskLevelLabel } from '@/lib/utils/risk-calculator'
import { cn } from '@/lib/utils'

interface RiskBadgeProps {
  level: RiskLevel
  showIcon?: boolean
  showLabel?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function RiskBadge({
  level,
  showIcon = true,
  showLabel = true,
  className,
  size = 'md',
}: RiskBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium',
        getRiskLevelColor(level),
        sizeClasses[size],
        className
      )}
    >
      {showIcon && <span>{getRiskLevelIcon(level)}</span>}
      {showLabel && <span>{getRiskLevelLabel(level)}</span>}
    </span>
  )
}
