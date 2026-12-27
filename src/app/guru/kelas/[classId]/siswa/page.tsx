'use client'

import { useState } from 'react'
import { Plus, Upload, Users, Hash } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { StudentTable } from '@/components/students/StudentTable'
import { StudentFormModal } from '@/components/students/StudentFormModal'
import { StudentQRCard } from '@/components/students/StudentQRCard'
import { TableRowSkeleton } from '@/components/ui/Skeleton'
import { useStudents } from '@/hooks/useStudents'
import { useAuth } from '@/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import type { Student, Class } from '@/types'

interface Props { params: { classId: string } }

export default function SiswaPage({ params }: Props) {
  const { user } = useAuth()
  const { students, loading, addStudent, importStudents, updateStudent, deleteStudent } = useStudents(params.classId)
  const [showAdd, setShowAdd] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)
  const [showQR, setShowQR] = useState<Student | null>(null)
  const [showImport, setShowImport] = useState(false)
  const [importText, setImportText] = useState('')
  const [importLoading, setImportLoading] = useState(false)
  const [cls, setCls] = useState<Class | null>(null)
  const supabase = createClient()

  useState(() => {
    supabase.from('classes').select('*').eq('id', params.classId).single()
      .then(({ data }) => setCls(data))
  })

  const handleSave = async (data: { nis?: string; full_name: string }) => {
    if (!user) return
    if (editing) await updateStudent(editing.id, data)
    else await addStudent({ ...data, class_id: params.classId, teacher_id: user.id })
    setEditing(null)
  }

  const handleDelete = async (student: Student) => {
    if (!confirm(`Hapus siswa "${student.full_name}"?`)) return
    const { error } = await deleteStudent(student.id)
    if (error) toast.error('Gagal menghapus siswa.')
    else toast.success('Siswa dihapus.')
  }

  const handleImport = async () => {
    if (!user || !importText.trim()) { toast.error('Isi data siswa terlebih dahulu.'); return }
    setImportLoading(true)
    const rows = importText.trim().split('\n').map(line => {
      const parts = line.split(',').map(s => s.trim())
      if (parts.length >= 2) return { nis: parts[0], full_name: parts[1] }
      return { full_name: parts[0] }
    }).filter(r => r.full_name)

    if (rows.length === 0) { toast.error('Format tidak valid. Gunakan: NIS,Nama per baris.'); setImportLoading(false); return }

    const { error } = await importStudents(rows, params.classId, user.id)
    if (error) toast.error('Gagal impor: ' + error.message)
    else { toast.success(`${rows.length} siswa berhasil diimpor.`); setShowImport(false); setImportText('') }
    setImportLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Page header */}
      <div className="bg-white border-b border-slate-100 px-6 py-5 md:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 pl-8 md:pl-0">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest flex items-center gap-1">
              <Hash className="w-3 h-3" /> Data Siswa
            </p>
            <h1 className="text-xl font-black text-[#1E293B] mt-0.5">
              Daftar Siswa
              {!loading && (
                <span className="ml-2 text-sm font-semibold text-slate-400">({students.length})</span>
              )}
            </h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowImport(true)}>
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Impor CSV</span>
            </Button>
            <Button variant="primary" size="sm" onClick={() => { setEditing(null); setShowAdd(true) }}>
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tambah Siswa</span>
              <span className="sm:hidden">Tambah</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up">
          {loading ? (
            <table className="w-full text-sm">
              <tbody>
                {Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />)}
              </tbody>
            </table>
          ) : students.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-7 h-7 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Belum ada siswa</p>
              <p className="text-sm text-slate-400 mt-1">Tambahkan manual atau impor dari CSV.</p>
            </div>
          ) : (
            <StudentTable
              students={students}
              onEdit={s => { setEditing(s); setShowAdd(true) }}
              onDelete={handleDelete}
              onShowQR={s => setShowQR(s)}
            />
          )}
        </div>
      </div>

      <StudentFormModal
        open={showAdd}
        onClose={() => { setShowAdd(false); setEditing(null) }}
        onSave={handleSave}
        initial={editing}
      />

      <StudentQRCard open={!!showQR} onClose={() => setShowQR(null)} student={showQR} cls={cls} />

      <Modal
        open={showImport}
        onClose={() => setShowImport(false)}
        title="Impor Siswa dari CSV"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowImport(false)}>Batal</Button>
            <Button variant="primary" loading={importLoading} onClick={handleImport}>
              Impor Sekarang
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-700">
            Format: <code className="bg-white/70 px-1.5 py-0.5 rounded-lg font-mono text-xs">NIS,Nama Lengkap</code> per baris. Kolom NIS opsional.
          </div>
          <textarea
            className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669] resize-none bg-slate-50 transition-all"
            rows={8}
            placeholder={"123456,Budi Santoso\n123457,Ani Lestari\n123458,Dinda Puspita"}
            value={importText}
            onChange={e => setImportText(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  )
}
