'use client'

import { useState } from 'react'
import { Sun, QrCode } from 'lucide-react'
import { QRDisplay } from '@/components/attendance/QRDisplay'
import { useStudents } from '@/hooks/useStudents'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

interface Props { params: { classId: string } }

export default function SiswaQRPage({ params }: Props) {
  const { students, loading } = useStudents(params.classId)
  const [selectedId, setSelectedId] = useState<string>('')
  const selected = students.find(s => s.id === selectedId) ?? null

  return (
    <div className="px-4 py-5 max-w-sm mx-auto">
      <div className="animate-fade-up">
        <h1 className="text-xl font-black text-slate-800 mb-1">QR Absensi Saya</h1>
        <p className="text-sm text-slate-500 mb-5">Pilih namamu, lalu tunjukkan QR kepada guru.</p>
      </div>

      {/* Pilih nama */}
      <div className="mb-6 animate-fade-up delay-100">
        <label className="text-sm font-semibold text-slate-700 block mb-1.5">Nama Siswa</label>
        {loading ? (
          <Skeleton className="h-10 w-full" />
        ) : (
          <select
            className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#059669] bg-white transition-all"
            value={selectedId}
            onChange={e => setSelectedId(e.target.value)}
          >
            <option value="">— Pilih nama kamu —</option>
            {students.map(s => (
              <option key={s.id} value={s.id}>
                {s.full_name}{s.nis ? ` (${s.nis})` : ''}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* QR Display */}
      {selected ? (
        <div className="animate-scale-in bg-white rounded-2xl border border-[#E2E8F0] shadow-lg p-6">
          <QRDisplay
            token={selected.qr_token}
            studentName={selected.full_name}
            nis={selected.nis}
            size={240}
          />
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-amber-600 bg-amber-50 rounded-xl px-3 py-2">
            <Sun className="w-3.5 h-3.5" />
            Naikkan kecerahan layar untuk memudahkan scan.
          </div>
        </div>
      ) : (
        <div className={cn(
          'text-center py-16 bg-white rounded-2xl border border-[#E2E8F0]',
          'animate-fade-up delay-150'
        )}>
          <div className="w-16 h-16 bg-[#D1FAE5] rounded-2xl flex items-center justify-center mx-auto mb-3 animate-bounce-in">
            <QrCode className="w-8 h-8 text-[#059669]" />
          </div>
          <p className="text-sm text-slate-400">Pilih namamu di atas untuk menampilkan QR.</p>
        </div>
      )}
    </div>
  )
}
