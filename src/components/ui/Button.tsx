import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const variantClasses = {
  primary:   'bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white border-transparent shadow-sm hover:shadow-blue-200 hover:shadow-md',
  secondary: 'bg-[#059669] hover:bg-[#047857] active:bg-[#065F46] text-white border-transparent shadow-sm hover:shadow-emerald-200 hover:shadow-md',
  outline:   'bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 border-[#E2E8F0] hover:border-slate-300 shadow-xs',
  danger:    'bg-[#EF4444] hover:bg-red-600 active:bg-red-700 text-white border-transparent shadow-sm hover:shadow-red-200 hover:shadow-md',
  ghost:     'bg-transparent hover:bg-slate-100 active:bg-slate-200 text-slate-500 border-transparent',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs font-semibold gap-1.5 rounded-lg',
  md: 'px-4 py-2 text-sm font-semibold gap-2 rounded-xl',
  lg: 'px-6 py-2.5 text-sm font-semibold gap-2 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center border',
          'transition-all duration-200 ease-out',
          'active:scale-95',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 disabled:shadow-none',
          variant === 'primary'   && 'focus:ring-[#2563EB]',
          variant === 'secondary' && 'focus:ring-[#059669]',
          variant === 'danger'    && 'focus:ring-[#EF4444]',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading
          ? <Loader2 className="w-4 h-4 animate-spin" />
          : children
        }
      </button>
    )
  }
)

Button.displayName = 'Button'
