'use client'

import { Toaster } from 'sonner'

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      gap={8}
      toastOptions={{
        duration: 3000,
        classNames: {
          toast: 'animate-slide-down font-sans rounded-2xl shadow-lg border text-sm px-4 py-3 flex items-center gap-3',
          success: '!bg-[#D1FAE5] !border-[#059669]/30 !text-[#065F46]',
          error:   '!bg-[#FEE2E2] !border-red-300/50 !text-[#991B1B]',
          info:    '!bg-[#DBEAFE] !border-blue-300/50 !text-[#1E40AF]',
          warning: '!bg-[#FEF3C7] !border-amber-300/50 !text-[#92400E]',
          icon:    'animate-bounce-in',
        },
      }}
    />
  )
}
