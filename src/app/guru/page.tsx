'use client'

import { useState } from 'react'
import { Plus, BookOpen, Users, Sparkles, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { ClassCard } from '@/components/classes/ClassCard'
import { ClassFormModal } from '@/components/classes/ClassFormModal'
import { CardSkeleton } from '@/components/ui/Skeleton'
import { useAuth } from '@/hooks/useAuth'
import { useClasses } from '@/hooks/useClasses'
import type { Class } from '@/types'

export default function GuruDashboard() {
  const { user, profile } = useAuth()
  const { classes, loading, addClass, updateClass, deleteClass } = useClasses(user?.id)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Class | null>(null)

  const handleSave = async (data: Pick<Class, 'class_name' | 'subject_name' | 'student_access_code'>) => {
    if (!user) return
    if (editing) {
      const { error } = await updateClass(editing.id, data)
      if (error) toast.error('Gagal memperbarui kelas.')
      else toast.success('Kelas berhasil diperbarui.')
    } else {
      const { error } = await addClass({ ...data, teacher_id: user.id })
      if (error) toast.error('Gagal menambah kelas.')
      else toast.success('Kelas berhasil ditambahkan.')
    }
    setEditing(null)
  }

  const handleDelete = async (cls: Class) => {
    if (!confirm(`Hapus kelas "${cls.class_name}"? Semua data siswa dan absensi akan ikut terhapus.`)) return
    const { error } = await deleteClass(cls.id)
    if (error) toast.error('Gagal menghapus kelas.')
    else toast.success('Kelas berhasil dihapus.')
  }

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 11) return 'Selamat pagi'
    if (h < 15) return 'Selamat siang'
    if (h < 18) return 'Selamat sore'
    return 'Selamat malam'
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ── Page header ── */}
      <div className="bg-white border-b border-slate-100 px-6 py-5 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="pl-8 md:pl-0">
            <p className="text-xs text-slate-400 font-medium">{greeting()},</p>
            <h1 className="text-xl font-black text-[#1E293B] mt-0.5">
              {profile?.full_name ?? 'Guru'} 👋
            </h1>
          </div>
          <Button variant="primary" size="sm" onClick={() => { setEditing(null); setShowModal(true) }}>
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Tambah Kelas</span>
            <span className="sm:hidden">Kelas</span>
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 space-y-6">

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            {
              label: 'Kelas Aktif',
              value: loading ? '…' : classes.length,
              icon: BookOpen,
              iconBg: 'bg-emerald-50',
              iconColor: 'text-[#059669]',
              trend: '+0 bulan ini',
            },
            {
              label: 'Total Siswa',
              value: '—',
              icon: Users,
              iconBg: 'bg-blue-50',
              iconColor: 'text-[#2563EB]',
              trend: 'Semua kelas',
            },
            {
              label: 'Aktivitas',
              value: 'Aktif',
              icon: TrendingUp,
              iconBg: 'bg-violet-50',
              iconColor: 'text-violet-600',
              trend: 'Hari ini',
            },
          ].map(({ label, value, icon: Icon, iconBg, iconColor, trend }) => (
            <div
              key={label}
              className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', iconBg)}>
                <Icon className={cn('w-5 h-5', iconColor)} />
              </div>
              <div className="min-w-0">
                <p className="text-xl font-black text-[#1E293B]">{value}</p>
                <p className="text-xs text-slate-400 truncate">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Class grid ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#059669]" />
              <h2 className="text-sm font-bold text-slate-600">Daftar Kelas</h2>
              {!loading && classes.length > 0 && (
                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-semibold">
                  {classes.length}
                </span>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : classes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm animate-fade-up">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-[#059669]" />
              </div>
              <p className="text-[#1E293B] font-semibold">Belum ada kelas</p>
              <p className="text-sm text-slate-400 mt-1 mb-5">Buat kelas pertamamu untuk mulai.</p>
              <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
                <Plus className="w-4 h-4" />
                Buat Kelas Pertama
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {classes.map((cls, i) => (
                <div key={cls.id} className={`animate-fade-up delay-${Math.min(i * 50 + 50, 300)}`}>
                  <ClassCard
                    cls={cls}
                    mode="guru"
                    onEdit={c => { setEditing(c); setShowModal(true) }}
                    onDelete={handleDelete}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ClassFormModal
        open={showModal}
        onClose={() => { setShowModal(false); setEditing(null) }}
        onSave={handleSave}
        initial={editing}
      />
    </div>
  )
}

// cn helper inline agar tidak perlu import tambahan di file ini
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
