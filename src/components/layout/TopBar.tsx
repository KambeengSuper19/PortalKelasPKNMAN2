'use client'

import { useState } from 'react'
import { Lock, GraduationCap } from 'lucide-react'
import { AdminPinModal } from '@/components/auth/AdminPinModal'

interface TopBarProps {
  schoolName?: string
}

export function TopBar({ schoolName }: TopBarProps) {
  const [showPinModal, setShowPinModal] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-white border-b border-slate-100 shadow-none">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center shadow-sm">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-black text-[#1E293B]">Portal Kelas</p>
            {schoolName && (
              <p className="text-xs text-slate-400 truncate max-w-[160px]">{schoolName}</p>
            )}
          </div>
        </div>

        <button
          onClick={() => setShowPinModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:border-[#059669] hover:text-[#059669] active:scale-95 transition-all duration-150"
        >
          <Lock className="w-3.5 h-3.5" />
          Mode Guru
        </button>
      </header>

      <AdminPinModal open={showPinModal} onClose={() => setShowPinModal(false)} />
    </>
  )
}
