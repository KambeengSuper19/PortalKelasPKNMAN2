import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { Student, Attendance, AttendanceStatus } from '@/types'

interface DailyRecapTableProps {
  students: Student[]
  attendance: Attendance[]
  date: string
}

export function DailyRecapTable({ students, attendance, date }: DailyRecapTableProps) {
  if (students.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="text-sm">Belum ada siswa di kelas ini.</p>
      </div>
    )
  }

  const statusCount: Record<AttendanceStatus, number> = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 }

  const rows = students.map(student => {
    const record = attendance.find(a => a.student_id === student.id)
    const status: AttendanceStatus = record?.status ?? 'Alpa'
    statusCount[status]++
    return { student, status, method: record?.scan_method ?? null }
  })

  const pct = students.length > 0
    ? ((statusCount.Hadir / students.length) * 100).toFixed(1)
    : '0.0'

  return (
    <div>
      {/* Sub-header tanggal */}
      <div className="px-5 py-3 bg-slate-50 border-b border-[#E2E8F0] flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">{formatDate(date)}</p>
        <p className="text-xs text-slate-500">
          Kehadiran: <span className="font-bold text-[#059669]">{pct}%</span>
          {' '}({statusCount.Hadir}/{students.length} siswa)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0]">
              <th className="text-left px-4 py-3 font-semibold text-slate-500 w-10">No</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 hidden sm:table-cell">NIS</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500">Nama Siswa</th>
              <th className="text-center px-4 py-3 font-semibold text-slate-500">Status</th>
              <th className="text-center px-4 py-3 font-semibold text-slate-500 hidden md:table-cell">Metode</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ student, status, method }, idx) => (
              <tr key={student.id} className="border-b border-[#E2E8F0] hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
                <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{student.nis ?? '-'}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{student.full_name}</td>
                <td className="px-4 py-3 text-center">
                  <Badge variant={status}>{status}</Badge>
                </td>
                <td className="px-4 py-3 text-center hidden md:table-cell">
                  {method ? (
                    <span className="text-xs text-slate-400">
                      {method === 'QR_SCAN' ? '📷 Scan QR' : '✏️ Manual'}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
