'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Save } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Student, Attendance, AttendanceStatus } from '@/types'

interface AttendanceTableProps {
  students: Student[]
  attendance: Attendance[]
  date: string
  classId: string
  teacherId: string
  onSave: (records: {
    class_id: string
    student_id: string
    teacher_id: string
    attendance_date: string
    status: AttendanceStatus
    scan_method: 'QR_SCAN' | 'MANUAL'
  }[]) => Promise<void | { data: unknown; error: unknown }>
}

const statusOptions: AttendanceStatus[] = ['Hadir', 'Izin', 'Sakit', 'Alpa']

export function AttendanceTable({ students, attendance, date, classId, teacherId, onSave }: AttendanceTableProps) {
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const map: Record<string, AttendanceStatus> = {}
    students.forEach(s => {
      const record = attendance.find(a => a.student_id === s.id)
      map[s.id] = record?.status ?? 'Alpa'
    })
    setStatuses(map)
  }, [students, attendance])

  const handleSave = async () => {
    setSaving(true)
    try {
      const records = students.map(s => ({
        class_id: classId,
        student_id: s.id,
        teacher_id: teacherId,
        attendance_date: date,
        status: statuses[s.id] ?? 'Alpa',
        scan_method: 'MANUAL' as const,
      }))
      await onSave(records)
      toast.success('Absensi berhasil disimpan.')
    } catch {
      toast.error('Gagal menyimpan absensi.')
    } finally {
      setSaving(false)
    }
  }

  if (students.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-8">Belum ada siswa di kelas ini.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-[#E2E8F0]">
              <th className="text-left px-4 py-3 font-semibold text-slate-600 w-10">No</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden sm:table-cell">NIS</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-600">Nama Siswa</th>
              <th className="text-center px-4 py-3 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => {
              const current = statuses[student.id] ?? 'Alpa'
              return (
                <tr key={student.id} className="border-b border-[#E2E8F0] hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{student.nis ?? '-'}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{student.full_name}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1 flex-wrap">
                      {statusOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => setStatuses(prev => ({ ...prev, [student.id]: opt }))}
                          className={`focus:outline-none rounded-full transition-all ${current === opt ? 'ring-2 ring-offset-1 ring-slate-400 scale-105' : 'opacity-60 hover:opacity-100'}`}
                        >
                          <Badge variant={opt}>{opt}</Badge>
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <Button variant="primary" loading={saving} onClick={handleSave}>
          <Save className="w-4 h-4" />
          Simpan Semua Absensi
        </Button>
      </div>
    </div>
  )
}
