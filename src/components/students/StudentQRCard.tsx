'use client'

import { QRCodeSVG } from 'qrcode.react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Printer } from 'lucide-react'
import type { Student, Class } from '@/types'

interface StudentQRCardProps {
  open: boolean
  onClose: () => void
  student: Student | null
  cls: Class | null
}

export function StudentQRCard({ open, onClose, student, cls }: StudentQRCardProps) {
  if (!student) return null

  const handlePrint = () => window.print()

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Kartu QR Absensi Siswa"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Tutup</Button>
          <Button variant="secondary" onClick={handlePrint}>
            <Printer className="w-4 h-4" />
            Cetak
          </Button>
        </>
      }
    >
      <div
        id="qr-print-area"
        className="flex flex-col items-center gap-4 py-4 print:py-0"
      >
        {/* Header kartu */}
        <div className="text-center">
          <p className="text-xs font-semibold text-[#059669] uppercase tracking-widest">
            Kartu QR Absensi
          </p>
          {cls && (
            <p className="text-sm text-slate-500 mt-0.5">
              {cls.class_name} — {cls.subject_name}
            </p>
          )}
        </div>

        {/* QR Code */}
        <div className="p-4 bg-white rounded-xl border-2 border-[#E2E8F0] shadow-sm">
          <QRCodeSVG
            value={student.qr_token}
            size={200}
            level="H"
            includeMargin={false}
            fgColor="#1e293b"
          />
        </div>

        {/* Info siswa */}
        <div className="text-center">
          <p className="text-lg font-bold text-slate-800">{student.full_name}</p>
          {student.nis && (
            <p className="text-sm text-slate-500">NIS: {student.nis}</p>
          )}
          <p className="text-xs text-slate-400 font-mono mt-1 break-all">{student.qr_token}</p>
        </div>

        <p className="text-xs text-slate-400 text-center">
          Tunjukkan QR ini kepada guru saat absensi tatap muka.
        </p>
      </div>
    </Modal>
  )
}
