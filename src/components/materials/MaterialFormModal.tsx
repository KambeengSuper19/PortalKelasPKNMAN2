'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Youtube, HardDrive, FileText, Image, Link2, BookOpen, AlignLeft, Hash } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils'
import type { Material, ResourceType } from '@/types'

interface MaterialFormModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: Omit<Material, 'id' | 'created_at'>) => Promise<void>
  initial?: Material | null
  classId: string
  teacherId: string
}

const resourceTypes: { value: ResourceType; label: string; icon: React.ElementType; color: string; bg: string; border: string }[] = [
  { value: 'youtube', label: 'YouTube',      icon: Youtube,   color: 'text-red-500',    bg: 'bg-red-50',    border: 'border-red-200' },
  { value: 'gdrive',  label: 'Google Drive', icon: HardDrive, color: 'text-blue-500',   bg: 'bg-blue-50',   border: 'border-blue-200' },
  { value: 'pdf',     label: 'PDF',          icon: FileText,  color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
  { value: 'canva',   label: 'Canva',        icon: Image,     color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
]

export function MaterialFormModal({ open, onClose, onSave, initial, classId, teacherId }: MaterialFormModalProps) {
  const [title, setTitle] = useState('')
  const [chapter, setChapter] = useState('')
  const [description, setDescription] = useState('')
  const [resourceUrl, setResourceUrl] = useState('')
  const [resourceType, setResourceType] = useState<ResourceType | ''>('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (initial) {
      setTitle(initial.title)
      setChapter(initial.chapter)
      setDescription(initial.description ?? '')
      setResourceUrl(initial.resource_url)
      setResourceType(initial.resource_type ?? '')
    } else {
      setTitle(''); setChapter(''); setDescription(''); setResourceUrl(''); setResourceType('')
    }
  }, [initial, open])

  const handleSubmit = async () => {
    if (!title.trim() || !chapter.trim() || !resourceUrl.trim()) {
      toast.error('Judul, bab, dan tautan wajib diisi.')
      return
    }
    setLoading(true)
    try {
      await onSave({
        class_id: classId,
        teacher_id: teacherId,
        title: title.trim(),
        chapter: chapter.trim(),
        description: description.trim() || null,
        resource_url: resourceUrl.trim(),
        resource_type: (resourceType as ResourceType) || null,
      })
      toast.success(initial ? 'Materi berhasil diperbarui.' : 'Materi berhasil ditambahkan.')
      onClose()
    } catch {
      toast.error('Gagal menyimpan materi.')
    } finally {
      setLoading(false)
    }
  }

  const selectedType = resourceTypes.find(t => t.value === resourceType)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? 'Edit Materi' : 'Tambah Materi Baru'}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Batal</Button>
          <Button variant="primary" loading={loading} onClick={handleSubmit}>
            {initial ? 'Simpan Perubahan' : 'Tambah Materi'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">

        {/* Judul */}
        <Input
          label="Judul Materi"
          placeholder="Contoh: Sistem Pemerintahan Indonesia"
          value={title}
          onChange={e => setTitle(e.target.value)}
          leftIcon={<BookOpen className="w-4 h-4" />}
        />

        {/* Bab */}
        <Input
          label="Bab / Pertemuan"
          placeholder="Contoh: Bab 3 — Pertemuan 5"
          value={chapter}
          onChange={e => setChapter(e.target.value)}
          leftIcon={<Hash className="w-4 h-4" />}
        />

        {/* Deskripsi */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
            <AlignLeft className="w-4 h-4 text-slate-400" />
            Deskripsi Singkat
            <span className="text-xs text-slate-400 font-normal">(opsional)</span>
          </label>
          <textarea
            className={cn(
              'w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-slate-800',
              'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]',
              'resize-none transition-all duration-150 leading-relaxed'
            )}
            rows={3}
            placeholder="Tuliskan ringkasan singkat tentang materi ini..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <p className="text-xs text-slate-400">{description.length}/200 karakter</p>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E2E8F0]" />

        {/* Tipe Sumber */}
        <div>
          <label className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-slate-400" />
            Tipe Sumber
            <span className="text-xs text-slate-400 font-normal">(opsional)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {resourceTypes.map(({ value, label, icon: Icon, color, bg, border }) => {
              const active = resourceType === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setResourceType(active ? '' : value)}
                  className={cn(
                    'flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 text-xs font-semibold',
                    'transition-all duration-150 active:scale-95',
                    active
                      ? `${bg} ${border} ${color} shadow-sm scale-105`
                      : 'bg-white border-[#E2E8F0] text-slate-500 hover:bg-slate-50 hover:border-slate-300'
                  )}
                >
                  <Icon className={cn('w-5 h-5', active ? color : 'text-slate-400')} />
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tautan */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
            <Link2 className="w-4 h-4 text-slate-400" />
            Tautan Materi
            <span className="text-red-400 text-xs">*</span>
          </label>
          <div className="flex items-center gap-2">
            {selectedType && (
              <div className={cn(
                'shrink-0 flex items-center gap-1 px-2.5 py-2 rounded-xl border text-xs font-semibold',
                selectedType.bg, selectedType.border, selectedType.color
              )}>
                <selectedType.icon className="w-3.5 h-3.5" />
                {selectedType.label}
              </div>
            )}
            <input
              type="url"
              placeholder="https://drive.google.com/..."
              value={resourceUrl}
              onChange={e => setResourceUrl(e.target.value)}
              className={cn(
                'flex-1 rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm text-slate-800',
                'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-[#059669]',
                'transition-all duration-150'
              )}
            />
          </div>
        </div>

      </div>
    </Modal>
  )
}
