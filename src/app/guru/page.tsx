'use client'

import { useState } from 'react'
import { Plus, BookOpen, Users, TrendingUp, ArrowUpRight, Sparkles } from 'lucide-react'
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

  const stats = [
    {
      label: 'Kelas Aktif',
      value: loading ? '—' : String(classes.length),
      icon: BookOpen,
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      trend: '+0 bulan ini',
      trendColor: 'text-[#10B981]',
    },
    {
      label: 'Total Siswa',
      value: '—',
      icon: Users,
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      trend: 'Semua kelas',
      trendColor: 'text-slate-400',
    },
    {
      label: 'Aktivitas',
      value: 'Aktif',
      icon: TrendingUp,
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
      trend: 'Hari ini',
      trendColor: 'text-[#10B981]',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ── Top header bar ── */}
      <div className="bg-white border-b border-slate-100 px-6 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 pl-10 md:pl-0">
          <div>
            <p className="text-xs text-slate-400 font-medium">{greeting()},</p>
            <h1 className="text-lg font-bold text-[#0F172A] mt-0.5 tracking-tight">
              {profile?.full_name ?? 'Guru'} 👋
            </h1>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => { setEditing(null); setShowModal(true) }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tambah Kelas</span>
            <span className="sm:hidden">Kelas</span>
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 space-y-6">

        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map(({ label, value, icon: Icon, iconBg, iconColor, trend, trendColor }, i) => (
            <div
              key={label}
              className={`bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-fade-up delay-${i * 50 + 50}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}>
                  <Icon className={`w-4 h-4 ${iconColor}`} />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
              </div>
              <p className="text-2xl font-black text-[#0F172A] tracking-tight">{value}</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">{label}</p>
              <p className={`text-xs mt-2 font-semibold flex items-center gap-1 ${trendColor}`}>
                <span className="text-base leading-none">↑</span> {trend}
              </p>
            </div>
          ))}
        </div>

        {/* ── Class Grid ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
              <h2 className="text-sm font-bold text-[#0F172A]">Daftar Kelas</h2>
              {!loading && classes.length > 0 && (
                <span className="text-[11px] bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 px-2 py-0.5 rounded-full font-bold">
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
              <div className="w-14 h-14 bg-[#EFF6FF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-[#2563EB]" />
              </div>
              <p className="text-[#0F172A] font-semibold text-sm">Belum ada kelas</p>
              <p className="text-xs text-slate-400 mt-1 mb-5">Buat kelas pertamamu untuk mulai.</p>
              <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
                <Plus className="w-3.5 h-3.5" />
                Buat Kelas Pertama
              </Button>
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
