'use client'

import { QrCode, Pencil, Trash2 } from 'lucide-react'
import type { Student } from '@/types'

interface StudentTableProps {
  students: Student[]
  onEdit: (student: Student) => void
  onDelete: (student: Student) => void
  onShowQR: (student: Student) => void
}

export function StudentTable({ students, onEdit, onDelete, onShowQR }: StudentTableProps) {
  if (students.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="text-sm">Belum ada siswa. Tambahkan siswa di atas.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider w-10">No</th>
            <th className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">NIS</th>
            <th className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Nama Lengkap</th>
            <th className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">QR Token</th>
            <th className="text-center px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {students.map((student, idx) => (
            <tr key={student.id} className="hover:bg-slate-50/70 transition-colors duration-100 group">
              <td className="px-5 py-3.5 text-slate-400 text-xs font-medium">{idx + 1}</td>
              <td className="px-5 py-3.5">
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg font-mono font-medium">
                  {student.nis ?? '—'}
                </span>
              </td>
              <td className="px-5 py-3.5 font-semibold text-[#1E293B]">{student.full_name}</td>
              <td className="px-5 py-3.5 text-slate-400 font-mono text-xs hidden lg:table-cell">
                <span className="bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                  {student.qr_token.substring(0, 20)}…
                </span>
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    onClick={() => onShowQR(student)}
                    title="Tampilkan QR Code"
                    className="w-7 h-7 rounded-lg bg-emerald-50 hover:bg-emerald-100 flex items-center justify-center transition-colors active:scale-90"
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#059669]" />
                  </button>
                  <button
                    onClick={() => onEdit(student)}
                    title="Edit"
                    className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-blue-50 flex items-center justify-center transition-colors active:scale-90"
                  >
                    <Pencil className="w-3.5 h-3.5 text-slate-500 hover:text-blue-500" />
                  </button>
                  <button
                    onClick={() => onDelete(student)}
                    title="Hapus"
                    className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-red-50 flex items-center justify-center transition-colors active:scale-90"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-500" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
