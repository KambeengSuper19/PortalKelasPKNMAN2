import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  header?: ReactNode
  footer?: ReactNode
  noPadding?: boolean
}

export function Card({ children, className, header, footer, noPadding }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-[#E2E8F0] shadow-sm',
        className
      )}
    >
      {header && (
        <div className="px-5 py-4 border-b border-[#E2E8F0]">
          {header}
        </div>
      )}
      <div className={cn(!noPadding && 'p-5')}>
        {children}
      </div>
      {footer && (
        <div className="px-5 py-4 border-t border-[#E2E8F0] bg-slate-50 rounded-b-xl">
          {footer}
        </div>
      )}
    </div>
  )
}
