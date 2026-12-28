'use client'

import { Toaster } from 'sonner'

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      gap={8}
      toastOptions={{
        duration: 3500,
        classNames: {
          toast: [
            'animate-slide-right font-sans rounded-2xl shadow-lg shadow-slate-200/80',
            'border border-slate-100 text-sm px-4 py-3.5',
            'flex items-center gap-3 overflow-hidden',
          ].join(' '),
          success: '!bg-white !border-[#10B981]/30 !text-[#064E3B]',
          error:   '!bg-white !border-[#EF4444]/30 !text-[#991B1B]',
          info:    '!bg-white !border-[#2563EB]/30 !text-[#1E3A8A]',
          warning: '!bg-white !border-amber-400/30 !text-amber-900',
          icon:    'animate-bounce-in shrink-0',
          title:   'font-semibold text-[#0F172A] text-sm',
          description: 'text-slate-500 text-xs mt-0.5',
        },
      }}
    />
  )
}
