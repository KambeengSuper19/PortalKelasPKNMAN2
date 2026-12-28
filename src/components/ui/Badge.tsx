import { cn } from '@/lib/utils'
import type { AttendanceStatus } from '@/types'

interface BadgeProps {
  children: React.ReactNode
  variant?: AttendanceStatus | 'default' | 'blue' | 'purple' | 'orange' | 'green' | 'red'
  className?: string
  dot?: boolean
}

const variantClasses: Record<string, string> = {
  Hadir:   'bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/20',
  Izin:    'bg-[#EFF6FF] text-[#1E40AF] border border-[#2563EB]/20',
  Sakit:   'bg-amber-50  text-amber-800  border border-amber-200',
  Alpa:    'bg-red-50    text-red-700    border border-red-200',
  default: 'bg-slate-100 text-slate-600  border border-slate-200',
  blue:    'bg-[#EFF6FF] text-[#2563EB]  border border-[#2563EB]/20',
  green:   'bg-[#ECFDF5] text-[#059669]  border border-[#10B981]/20',
  red:     'bg-red-50    text-red-600    border border-red-200',
  purple:  'bg-purple-50 text-purple-700 border border-purple-200',
  orange:  'bg-orange-50 text-orange-700 border border-orange-200',
}

const dotColors: Record<string, string> = {
  Hadir: 'bg-[#10B981]', Izin: 'bg-[#2563EB]',
  Sakit: 'bg-amber-500', Alpa: 'bg-[#EF4444]',
  default: 'bg-slate-400', blue: 'bg-[#2563EB]',
  green: 'bg-[#10B981]', red: 'bg-[#EF4444]',
}

export function Badge({ children, variant = 'default', className, dot }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold',
      variantClasses[variant] ?? variantClasses.default,
      className
    )}>
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant] ?? 'bg-slate-400')} />
      )}
      {children}
    </span>
  )
}
