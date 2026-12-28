'use client'

import Link from 'next/link'
import { Users, BookOpen, ArrowRight, Pencil, Trash2, Lock, ArrowUpRight } from 'lucide-react'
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

const accents = [
  { light: 'bg-[#EFF6FF]', text: 'text-[#2563EB]', bar: 'bg-[#2563EB]', badge: 'bg-[#2563EB]' },
  { light: 'bg-[#ECFDF5]', text: 'text-[#059669]', bar: 'bg-[#059669]', badge: 'bg-[#059669]' },
  { light: 'bg-violet-50',  text: 'text-violet-600', bar: 'bg-violet-500', badge: 'bg-violet-500' },
  { light: 'bg-amber-50',   text: 'text-amber-600',  bar: 'bg-amber-500',  badge: 'bg-amber-500' },
  { light: 'bg-rose-50',    text: 'text-rose-600',   bar: 'bg-rose-500',   badge: 'bg-rose-500' },
  { light: 'bg-cyan-50',    text: 'text-cyan-600',   bar: 'bg-cyan-500',   badge: 'bg-cyan-500' },
]

function getAccent(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash)
  return accents[Math.abs(hash) % accents.length]
}

export function ClassCard({ cls, studentCount, mode = 'guru', onEnter, onEdit, onDelete }: ClassCardProps) {
  const a = getAccent(cls.id)

  return (
    <div className={cn(
      'bg-white rounded-2xl border border-slate-100 overflow-hidden flex flex-col',
      'shadow-sm hover:shadow-lg hover:-translate-y-1',
      'transition-all duration-200 ease-out group'
    )}>
      {/* Top accent bar */}
      <div className={`h-1 w-full ${a.bar}`} />

      {/* Body */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className={`w-10 h-10 rounded-xl ${a.light} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110`}>
            <BookOpen className={`w-5 h-5 ${a.text}`} />
          </div>

          {mode === 'guru' && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <button
                onClick={() => onEdit?.(cls)}
                className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-blue-50 hover:text-[#2563EB] flex items-center justify-center transition-colors active:scale-90"
                title="Edit kelas"
              >
                <Pencil className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                onClick={() => onDelete?.(cls)}
                className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-red-50 flex items-center justify-center transition-colors active:scale-90"
                title="Hapus kelas"
              >
                <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-[#EF4444]" />
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1">
          <p className={`text-xs font-semibold ${a.text} uppercase tracking-wide`}>{cls.subject_name}</p>
          <h3 className="text-lg font-black text-[#0F172A] mt-0.5 tracking-tight">{cls.class_name}</h3>
        </div>

        {/* Meta strip */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
          {studentCount !== undefined ? (
            <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-[#0F172A]">{studentCount}</span> siswa
            </span>
          ) : (
            <span className={`text-xs font-medium ${a.text} flex items-center gap-1`}>
              {mode === 'guru' ? (
                <span className="font-mono text-[11px] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg text-slate-500">
                  {cls.student_access_code}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-slate-400">
                  <Lock className="w-3 h-3" /> Butuh kode
                </span>
              )}
            </span>
          )}

          {mode === 'guru' ? (
            <Link
              href={`/guru/kelas/${cls.id}`}
              className={cn(
                'flex items-center gap-1 text-xs font-semibold',
                a.text,
                'hover:gap-2 transition-all duration-150'
              )}
            >
              Kelola <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <button
              onClick={onEnter}
              className={cn(
                'flex items-center gap-1 text-xs font-semibold',
                a.text,
                'hover:gap-2 transition-all duration-150 active:scale-90'
              )}
            >
              Masuk <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
