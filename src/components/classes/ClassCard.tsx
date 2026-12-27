'use client'

import Link from 'next/link'
import { Users, BookOpen, ArrowRight, Pencil, Trash2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { Class } from '@/types'

interface ClassCardProps {
  cls: Class
  studentCount?: number
  mode?: 'guru' | 'siswa'
  onEnter?: () => void
  onEdit?: (cls: Class) => void
  onDelete?: (cls: Class) => void
}

// Palet warna kartu — tidak menyimpan kode akses
const palettes = [
  { from: 'from-emerald-400', to: 'to-teal-500',   dot: 'bg-emerald-300' },
  { from: 'from-blue-400',    to: 'to-indigo-500',  dot: 'bg-blue-300' },
  { from: 'from-violet-400',  to: 'to-purple-500',  dot: 'bg-violet-300' },
  { from: 'from-orange-400',  to: 'to-rose-400',    dot: 'bg-orange-300' },
  { from: 'from-cyan-400',    to: 'to-sky-500',     dot: 'bg-cyan-300' },
  { from: 'from-pink-400',    to: 'to-fuchsia-500', dot: 'bg-pink-300' },
]

function getPalette(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash)
  return palettes[Math.abs(hash) % palettes.length]
}

export function ClassCard({ cls, studentCount, mode = 'guru', onEnter, onEdit, onDelete }: ClassCardProps) {
  const p = getPalette(cls.id)

  return (
    <div className={cn(
      'bg-white rounded-3xl overflow-hidden flex flex-col',
      'border border-slate-100 shadow-sm',
      'hover:shadow-xl hover:-translate-y-1',
      'transition-all duration-250 ease-out group'
    )}>
      {/* ── Banner ── */}
      <div className={`bg-gradient-to-br ${p.from} ${p.to} px-5 pt-5 pb-10 relative overflow-hidden`}>
        {/* Dekorasi lingkaran */}
        <div className={cn('absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-20', p.dot)} />
        <div className={cn('absolute right-8 bottom-2 w-14 h-14 rounded-full opacity-15', p.dot)} />

        <div className="relative flex items-start justify-between gap-2">
          {/* Ikon */}
          <div className="w-11 h-11 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-white" />
          </div>

          {/* Tombol edit/hapus (guru, muncul saat hover) */}
          {mode === 'guru' && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <button
                onClick={() => onEdit?.(cls)}
                className="w-7 h-7 rounded-xl bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors active:scale-90"
                title="Edit kelas"
              >
                <Pencil className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                onClick={() => onDelete?.(cls)}
                className="w-7 h-7 rounded-xl bg-white/20 hover:bg-red-500/50 flex items-center justify-center transition-colors active:scale-90"
                title="Hapus kelas"
              >
                <Trash2 className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          )}
        </div>

        <div className="relative mt-4">
          <p className="text-white/70 text-xs font-semibold uppercase tracking-wide">{cls.subject_name}</p>
          <h3 className="text-white text-2xl font-black mt-0.5 leading-tight">{cls.class_name}</h3>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-5 pb-5 flex flex-col gap-3 flex-1 -mt-4">
        {/* Info strip */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-2.5 flex items-center justify-between gap-2">
          {studentCount !== undefined ? (
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-700">{studentCount}</span> siswa
            </span>
          ) : (
            <span className="text-xs text-slate-400">Kelas {cls.class_name}</span>
          )}

          {/* Mode guru: tampilkan kode akses. Mode siswa: SEMBUNYIKAN */}
          {mode === 'guru' ? (
            <span className="text-[11px] text-slate-400 font-mono bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-100">
              {cls.student_access_code}
            </span>
          ) : (
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Butuh kode
            </span>
          )}
        </div>

        {/* CTA button */}
        {mode === 'guru' ? (
          <Link href={`/guru/kelas/${cls.id}`} className="mt-auto">
            <Button variant="primary" size="sm" className="w-full rounded-2xl">
              Kelola Kelas
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        ) : (
          <Button
            variant="primary"
            size="sm"
            className="mt-auto w-full rounded-2xl"
            onClick={onEnter}
          >
            Masuk Kelas
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  )
}
