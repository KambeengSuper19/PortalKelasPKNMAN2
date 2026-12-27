import { cn } from '@/lib/utils'
import type { AttendanceStatus } from '@/types'

interface BadgeProps {
  children: React.ReactNode
  variant?: AttendanceStatus | 'default' | 'blue' | 'purple' | 'orange'
  className?: string
}

const variantClasses: Record<string, string> = {
  Hadir: 'bg-[#D1FAE5] text-[#065F46]',
  Izin: 'bg-[#DBEAFE] text-[#1E40AF]',
  Sakit: 'bg-[#FEF3C7] text-[#92400E]',
  Alpa: 'bg-[#FEE2E2] text-[#991B1B]',
  default: 'bg-slate-100 text-slate-700',
  blue: 'bg-[#DBEAFE] text-[#1E40AF]',
  purple: 'bg-purple-100 text-purple-800',
  orange: 'bg-orange-100 text-orange-800',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantClasses[variant] ?? variantClasses.default,
        className
      )}
    >
      {children}
    </span>
  )
}
