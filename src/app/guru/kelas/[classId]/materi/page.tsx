'use client'

import { useState } from 'react'
import { Plus, BookOpen } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { MaterialCard } from '@/components/materials/MaterialCard'
import { MaterialFormModal } from '@/components/materials/MaterialFormModal'
import { MaterialSearch } from '@/components/materials/MaterialSearch'
import { MaterialCardSkeleton } from '@/components/ui/Skeleton'
import { useMaterials } from '@/hooks/useMaterials'
import { useAuth } from '@/hooks/useAuth'
import type { Material } from '@/types'

interface Props { params: { classId: string } }

export default function MateriPage({ params }: Props) {
  const { user } = useAuth()
  const { materials, loading, addMaterial, updateMaterial, deleteMaterial } = useMaterials(params.classId)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Material | null>(null)
  const [search, setSearch] = useState('')

  const filtered = materials.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.chapter.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = async (data: Omit<Material, 'id' | 'created_at'>) => {
    if (editing) await updateMaterial(editing.id, data)
    else await addMaterial(data)
    setEditing(null)
  }

  const handleDelete = async (material: Material) => {
    if (!confirm(`Hapus materi "${material.title}"?`)) return
    const { error } = await deleteMaterial(material.id)
    if (error) toast.error('Gagal menghapus materi.')
    else toast.success('Materi dihapus.')
  }

  return (
    <div className="p-6 max-w-7xl mx-auto w-full animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-xl font-bold text-slate-800">Materi Pembelajaran</h1>
        <Button variant="primary" onClick={() => { setEditing(null); setShowModal(true) }}>
          <Plus className="w-4 h-4" />
          Tambah Materi
        </Button>
      </div>

      <div className="mb-5 max-w-sm">
        <MaterialSearch value={search} onChange={setSearch} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <MaterialCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] animate-fade-up">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">
            {search ? 'Materi tidak ditemukan.' : 'Belum ada materi.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m, i) => (
            <MaterialCard
              key={m.id}
              material={m}
              mode="guru"
              index={i}
              onEdit={mat => { setEditing(mat); setShowModal(true) }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {user && (
        <MaterialFormModal
          open={showModal}
          onClose={() => { setShowModal(false); setEditing(null) }}
          onSave={handleSave}
          initial={editing}
          classId={params.classId}
          teacherId={user.id}
        />
      )}
    </div>
  )
}
