'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { GraduationCap, Lock, Search, ArrowRight, Sparkles, Eye, EyeOff, BookOpen } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { ClassCard } from '@/components/classes/ClassCard'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { AdminPinModal } from '@/components/auth/AdminPinModal'
import { CardSkeleton } from '@/components/ui/Skeleton'
import type { Class } from '@/types'

function HomePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [selectedClass, setSelectedClass] = useState<Class | null>(null)
  const [accessCode, setAccessCode] = useState('')
  const [showCode, setShowCode] = useState(false)
  const [codeLoading, setCodeLoading] = useState(false)

  useEffect(() => {
    if (searchParams.get('show_guru') === '1') {
      setShowAdminModal(true)
      window.history.replaceState({}, '', '/')
    }
  }, [searchParams])

  useEffect(() => {
    supabase.from('classes').select('*').order('class_name')
      .then(({ data }) => { setClasses(data ?? []); setLoading(false) })
  }, [])

  // ── Logika validasi kode — TIDAK DIUBAH ──
  const handleEnterClass = async () => {
    if (!selectedClass) return
    if (!accessCode.trim()) { toast.error('Masukkan kode akses kelas.'); return }
    setCodeLoading(true)
    if (accessCode.trim() === selectedClass.student_access_code) {
      sessionStorage.setItem(`class_access_${selectedClass.id}`, '1')
      toast.success(`Selamat datang di ${selectedClass.class_name}!`)
      router.push(`/siswa/${selectedClass.id}`)
    } else {
      toast.error('Kode akses salah. Tanyakan ke gurumu.')
      setCodeLoading(false)
    }
  }

  const openClassModal = (cls: Class) => {
    setSelectedClass(cls)
    setAccessCode('')
    setShowCode(false)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-sm shadow-blue-200">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-black text-[#0F172A] tracking-tight">Portal Kelas PKN</span>
          </div>

          <button
            onClick={() => setShowAdminModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-[#EFF6FF] hover:border-[#2563EB] hover:text-[#2563EB] active:scale-95 transition-all duration-150"
          >
            <Lock className="w-3.5 h-3.5" />
            Mode Guru
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white border-b border-slate-100">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative max-w-5xl mx-auto px-4 py-10 sm:py-14 text-center">
          <div className="inline-flex items-center gap-2 bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 rounded-full px-3.5 py-1.5 text-xs font-bold mb-5 animate-fade-up">
            <Sparkles className="w-3.5 h-3.5" />
            Platform Kelas Digital PKN
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0F172A] leading-tight mb-3 tracking-tight animate-fade-up delay-50">
            Halo! Pilih Kelasmu 👋
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto animate-fade-up delay-100">
            Klik kelasmu dan masukkan kode dari guru untuk mulai belajar &amp; absen.
          </p>

          {!loading && classes.length > 0 && (
            <div className="inline-flex items-center gap-3 mt-5 bg-white border border-slate-100 rounded-2xl px-4 py-2.5 shadow-sm animate-fade-up delay-150">
              <span className="text-xs text-slate-500">
                <span className="font-black text-[#2563EB] text-sm">{classes.length}</span> kelas tersedia
              </span>
              <div className="w-px h-3 bg-slate-200" />
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Akses dengan kode guru
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ── Grid kelas ── */}
      <main className="max-w-5xl mx-auto px-4 py-8 pb-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : classes.length === 0 ? (
          <div className="text-center py-20 animate-fade-up">
            <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-slate-300" />
            </div>
            <p className="text-[#0F172A] font-semibold text-sm">Belum ada kelas tersedia</p>
            <p className="text-xs text-slate-400 mt-1">Hubungi gurumu untuk mendaftarkan kelas.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.map((cls, i) => (
              <div
                key={cls.id}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 60 + 50}ms` }}
              >
                <ClassCard
                  cls={cls}
                  mode="siswa"
                  onEnter={() => openClassModal(cls)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── Modal kode akses ── */}
      <Modal
        open={!!selectedClass}
        onClose={() => setSelectedClass(null)}
        title="Masuk ke Kelas"
        size="sm"
        icon={<BookOpen className="w-4 h-4 text-[#2563EB]" />}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setSelectedClass(null)}>Batal</Button>
            <Button variant="primary" size="sm" loading={codeLoading} onClick={handleEnterClass}>
              Masuk Kelas <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          {selectedClass && (
            <div className="flex items-center gap-3 bg-[#EFF6FF] border border-[#2563EB]/15 rounded-xl px-4 py-3">
              <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0 shadow-sm shadow-blue-200">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#0F172A] text-sm">{selectedClass.class_name}</p>
                <p className="text-xs text-slate-500">{selectedClass.subject_name}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Kode Akses</label>
            <div className="relative">
              <input
                type={showCode ? 'text' : 'password'}
                placeholder="Masukkan kode akses dari guru..."
                value={accessCode}
                onChange={e => setAccessCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleEnterClass()}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 pr-10 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowCode(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-slate-400">Kode diberikan oleh gurumu di kelas.</p>
          </div>
        </div>
      </Modal>

      <AdminPinModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
    </div>
  )
}

export default function HomePageWrapper() {
  return (
    <Suspense>
      <HomePage />
    </Suspense>
  )
}
