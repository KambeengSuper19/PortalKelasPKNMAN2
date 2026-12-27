'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { Class } from '@/types'

interface ClassFormModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: Pick<Class, 'class_name' | 'subject_name' | 'student_access_code'>) => Promise<void>
  initial?: Class | null
}

export function ClassFormModal({ open, onClose, onSave, initial }: ClassFormModalProps) {
  const [className, setClassName] = useState('')
  const [subjectName, setSubjectName] = useState('')
  const [accessCode, setAccessCode] = useState('muridmandabo')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (initial) {
      setClassName(initial.class_name)
      setSubjectName(initial.subject_name)
      setAccessCode(initial.student_access_code)
    } else {
      setClassName('')
      setSubjectName('')
      setAccessCode('muridmandabo')
    }
  }, [initial, open])

  const handleSubmit = async () => {
    if (!className.trim() || !subjectName.trim()) {
      toast.error('Nama kelas dan mata pelajaran wajib diisi.')
      return
    }
    setLoading(true)
    try {
      await onSave({
        class_name: className.trim(),
        subject_name: subjectName.trim(),
        student_access_code: accessCode.trim() || 'muridmandabo',
      })
      toast.success(initial ? 'Kelas berhasil diperbarui.' : 'Kelas berhasil ditambahkan.')
      onClose()
    } catch {
      toast.error('Gagal menyimpan kelas.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? 'Edit Kelas' : 'Tambah Kelas Baru'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Batal</Button>
          <Button variant="primary" loading={loading} onClick={handleSubmit}>
            {initial ? 'Simpan Perubahan' : 'Tambah Kelas'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Input
          label="Nama Kelas"
          placeholder="Contoh: X-A, XI-IPA 1"
          value={className}
          onChange={e => setClassName(e.target.value)}
        />
        <Input
          label="Mata Pelajaran"
          placeholder="Contoh: Pendidikan Pancasila"
          value={subjectName}
          onChange={e => setSubjectName(e.target.value)}
        />
        <Input
          label="Kode Akses Siswa"
          placeholder="muridmandabo"
          value={accessCode}
          onChange={e => setAccessCode(e.target.value)}
          helperText="Siswa memasukkan kode ini untuk masuk ke kelas."
        />
      </div>
    </Modal>
  )
}
