'use client'

import { useState, useEffect } from 'react'
import { BookOpen } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { MaterialCard } from '@/components/materials/MaterialCard'
import { MaterialSearch } from '@/components/materials/MaterialSearch'
import { MaterialCardSkeleton } from '@/components/ui/Skeleton'
import { useMaterials } from '@/hooks/useMaterials'
import type { Class } from '@/types'

interface Props { params: { classId: string } }

export default function SiswaMateriPage({ params }: Props) {
  const { materials, loading } = useMaterials(params.classId)
  const [search, setSearch] = useState('')
  const [cls, setCls] = useState<Class | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.from('classes').select('*').eq('id', params.classId).single()
      .then(({ data }) => setCls(data))
  }, [params.classId])

  const filtered = materials.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.chapter.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="px-4 py-5 max-w-2xl mx-auto">
      {cls && (
        <div className="mb-5 animate-fade-up">
          <span className="text-xs font-bold text-[#059669] uppercase tracking-widest">{cls.subject_name}</span>
          <h1 className="text-xl font-black text-slate-800 mt-0.5">{cls.class_name}</h1>
        </div>
      )}

      <div className="mb-5">
        <MaterialSearch value={search} onChange={setSearch} />
      </div>

      {loading ? (
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => <MaterialCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 animate-fade-up">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">
            {search ? 'Materi tidak ditemukan.' : 'Belum ada materi untuk kelas ini.'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2">
          {filtered.map((m, i) => (
            <MaterialCard key={m.id} material={m} mode="siswa" index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
