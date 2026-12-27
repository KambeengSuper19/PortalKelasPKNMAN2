'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { Student } from '@/types'

interface StudentFormModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: { nis?: string; full_name: string }) => Promise<void>
  initial?: Student | null
}

export function StudentFormModal({ open, onClose, onSave, initial }: StudentFormModalProps) {
  const [fullName, setFullName] = useState('')
  const [nis, setNis] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (initial) {
      setFullName(initial.full_name)
      setNis(initial.nis ?? '')
    } else {
      setFullName('')
      setNis('')
    }
  }, [initial, open])

  const handleSubmit = async () => {
    if (!fullName.trim()) {
      toast.error('Nama siswa wajib diisi.')
      return
    }
    setLoading(true)
    try {
      await onSave({ full_name: fullName.trim(), nis: nis.trim() || undefined })
      toast.success(initial ? 'Data siswa diperbarui.' : 'Siswa berhasil ditambahkan.')
      onClose()
    } catch {
      toast.error('Gagal menyimpan data siswa.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initial ? 'Edit Data Siswa' : 'Tambah Siswa'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Batal</Button>
          <Button variant="primary" loading={loading} onClick={handleSubmit}>
            {initial ? 'Simpan' : 'Tambah Siswa'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Input
          label="Nama Lengkap"
          placeholder="Masukkan nama lengkap siswa"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
        />
        <Input
          label="NIS (Opsional)"
          placeholder="Nomor Induk Siswa"
          value={nis}
          onChange={e => setNis(e.target.value)}
        />
      </div>
    </Modal>
  )
}
