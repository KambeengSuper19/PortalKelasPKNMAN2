'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { GraduationCap, LogOut, Lock } from 'lucide-react'
import { BottomNav } from '@/components/layout/BottomNav'
import { AdminPinModal } from '@/components/auth/AdminPinModal'
import { createClient } from '@/lib/supabase/client'
import type { Class } from '@/types'

interface Props {
  children: React.ReactNode
  params: { classId: string }
}

export default function SiswaClassLayout({ children, params }: Props) {
  const router = useRouter()
  const [cls, setCls] = useState<Class | null>(null)
  const [checking, setChecking] = useState(true)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    // Validasi akses — LOGIKA TIDAK DIUBAH
    const hasAccess = sessionStorage.getItem(`class_access_${params.classId}`)
    if (!hasAccess) {
      router.replace('/')
      return
    }

    supabase.from('classes').select('*').eq('id', params.classId).single()
      .then(({ data }) => {
        setCls(data)
        setChecking(false)
      })
  }, [params.classId, router])

  // ── Keluar / ganti kelas ── hanya hapus sessionStorage lalu redirect
  const handleLeaveClass = () => {
    if (!confirm('Keluar dari kelas ini dan kembali ke halaman pemilih kelas?')) return
    sessionStorage.removeItem(`class_access_${params.classId}`)
    router.replace('/')
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#059669] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Memverifikasi akses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">

      {/* ── Header siswa — baru, ada tombol keluar ── */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
          {/* Logo + nama kelas */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center shadow-sm">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-xs text-slate-400 font-medium">Kelas aktif</p>
              <p className="text-sm font-black text-[#1E293B] truncate max-w-[140px]">
                {cls?.class_name ?? '...'}
              </p>
            </div>
          </div>

          {/* Aksi kanan */}
          <div className="flex items-center gap-2">
            {/* Mode Guru shortcut */}
            <button
              onClick={() => setShowAdminModal(true)}
              className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-[#059669] active:scale-90 transition-all"
              title="Mode Guru"
            >
              <Lock className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {/* Tombol Keluar / Ganti Kelas */}
            <button
              onClick={handleLeaveClass}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-red-50 hover:border-red-300 hover:text-red-600 active:scale-95 transition-all duration-150"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ganti Kelas</span>
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <BottomNav classId={params.classId} />

      <AdminPinModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
    </div>
  )
}
