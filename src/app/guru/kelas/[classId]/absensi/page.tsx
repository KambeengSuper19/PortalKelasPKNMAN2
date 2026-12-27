'use client'

import { useState, useEffect } from 'react'
import { ClipboardList, QrCode, Calendar } from 'lucide-react'
import { cn, formatDate, getTodayDate } from '@/lib/utils'
import { AttendanceTable } from '@/components/attendance/AttendanceTable'
import { QRScanner } from '@/components/attendance/QRScanner'
import { useStudents } from '@/hooks/useStudents'
import { useAttendance } from '@/hooks/useAttendance'
import { useAuth } from '@/hooks/useAuth'
import { Badge } from '@/components/ui/Badge'

interface Props {
  params: { classId: string }
}

export default function AbsensiPage({ params }: Props) {
  const { user } = useAuth()
  const { students } = useStudents(params.classId)
  const { attendance, fetchAttendanceByDate, upsertBulkAttendance } = useAttendance(params.classId)
  const [tab, setTab] = useState<'manual' | 'scan'>('manual')
  const [date, setDate] = useState(getTodayDate())

  useEffect(() => {
    fetchAttendanceByDate(date)
  }, [date])

  const hadirCount = attendance.filter(a => a.status === 'Hadir').length
  const izinCount  = attendance.filter(a => a.status === 'Izin').length
  const sakitCount = attendance.filter(a => a.status === 'Sakit').length
  const alpaCount  = attendance.filter(a => a.status === 'Alpa').length
  const belumCount = students.length - attendance.length

  if (!user) return null

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#059669] to-[#047857] px-6 pt-7 pb-14">
        <div className="max-w-4xl mx-auto">
          <p className="text-emerald-200 text-xs font-medium uppercase tracking-widest mb-1">Absensi Harian</p>
          <h1 className="text-white text-xl font-black">{formatDate(date)}</h1>
          <p className="text-emerald-300 text-sm mt-0.5">{students.length} siswa terdaftar</p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              { label: 'Hadir', value: hadirCount, bg: 'bg-[#D1FAE5]/20', text: 'text-emerald-100' },
              { label: 'Izin',  value: izinCount,  bg: 'bg-blue-400/20',  text: 'text-blue-100' },
              { label: 'Sakit', value: sakitCount, bg: 'bg-amber-400/20', text: 'text-amber-100' },
              { label: 'Alpa',  value: alpaCount,  bg: 'bg-red-400/20',   text: 'text-red-100' },
              { label: 'Belum', value: belumCount, bg: 'bg-white/10',     text: 'text-white/70' },
            ].map(({ label, value, bg, text }) => (
              <div key={label} className={`${bg} backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-1.5`}>
                <span className={`text-sm font-black ${text}`}>{value}</span>
                <span className={`text-xs ${text} opacity-80`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 pb-10">
        {/* Date + tabs */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#059669] bg-white"
            />
          </div>

          <div className="flex gap-1 p-1 bg-slate-100 rounded-xl">
            {([
              { key: 'manual', label: 'Manual', icon: ClipboardList },
              { key: 'scan',   label: 'Scan QR', icon: QrCode },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  tab === key ? 'bg-white text-[#059669] shadow-sm' : 'text-slate-500 hover:text-slate-700'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden p-5">
          {tab === 'manual' ? (
            <AttendanceTable
              students={students}
              attendance={attendance}
              date={date}
              classId={params.classId}
              teacherId={user.id}
              onSave={upsertBulkAttendance}
            />
          ) : (
            <QRScanner
              classId={params.classId}
              teacherId={user.id}
              date={date}
              students={students}
            />
          )}
        </div>
      </div>
    </div>
  )
}
