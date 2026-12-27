'use client'

import { useState, useEffect, useCallback } from 'react'
import { Download, BarChart2, Calendar, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { RecapTable } from '@/components/attendance/RecapTable'
import { DailyRecapTable } from '@/components/attendance/DailyRecapTable'
import { useStudents } from '@/hooks/useStudents'
import { useAttendance } from '@/hooks/useAttendance'
import { exportAttendanceToExcel } from '@/lib/excel'
import { getMonthName, getTodayDate } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import type { AttendanceRecap, Class } from '@/types'

interface Props {
  params: { classId: string }
}

type ViewMode = 'bulanan' | 'harian'

export default function RekapPage({ params }: Props) {
  const now = new Date()
  const { students } = useStudents(params.classId)
  const { getRecap, fetchAttendanceByDate, attendance } = useAttendance(params.classId)
  const [viewMode, setViewMode] = useState<ViewMode>('bulanan')
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [date, setDate] = useState(getTodayDate())
  const [recap, setRecap] = useState<AttendanceRecap[]>([])
  const [loading, setLoading] = useState(false)
  const [cls, setCls] = useState<Class | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.from('classes').select('*').eq('id', params.classId).single()
      .then(({ data }) => setCls(data))
  }, [params.classId])

  // Load rekap bulanan
  useEffect(() => {
    if (viewMode !== 'bulanan' || students.length === 0) return
    const load = async () => {
      setLoading(true)
      const data = await getRecap(students, year, month)
      setRecap(data)
      setLoading(false)
    }
    load()
  }, [students, year, month, viewMode])

  // Load rekap harian
  useEffect(() => {
    if (viewMode !== 'harian') return
    fetchAttendanceByDate(date)
  }, [date, viewMode])

  const handleExport = () => {
    if (!cls) return
    exportAttendanceToExcel(recap, cls, `${getMonthName(month)}_${year}`)
  }

  const months = Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: getMonthName(i + 1) }))
  const years = [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1]

  // Summary stats untuk bulanan
  const totalHadir = recap.reduce((s, r) => s + r.hadir, 0)
  const totalIzin  = recap.reduce((s, r) => s + r.izin, 0)
  const totalSakit = recap.reduce((s, r) => s + r.sakit, 0)
  const totalAlpa  = recap.reduce((s, r) => s + r.alpa, 0)

  // Summary stats untuk harian
  const dailyHadir = attendance.filter(a => a.status === 'Hadir').length
  const dailyIzin  = attendance.filter(a => a.status === 'Izin').length
  const dailySakit = attendance.filter(a => a.status === 'Sakit').length
  const dailyAlpa  = attendance.filter(a => a.status === 'Alpa').length

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#059669] to-[#047857] px-6 pt-7 pb-14">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-emerald-200 text-xs font-medium uppercase tracking-widest">Rekapitulasi</p>
            <h1 className="text-white text-xl font-black mt-0.5">{cls?.class_name ?? '—'}</h1>
            <p className="text-emerald-300 text-sm">{cls?.subject_name}</p>
          </div>
          {viewMode === 'bulanan' && (
            <Button
              onClick={handleExport}
              disabled={recap.length === 0}
              className="bg-white text-[#059669] hover:bg-emerald-50 border-transparent font-semibold shrink-0"
            >
              <Download className="w-4 h-4" />
              Export Excel
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 pb-10">
        {/* View toggle */}
        <div className="flex gap-1 p-1 bg-white rounded-2xl shadow-sm border border-[#E2E8F0] w-fit mb-5">
          {([
            { key: 'bulanan', label: 'Per Bulan', icon: BarChart2 },
            { key: 'harian', label: 'Per Tanggal', icon: CalendarDays },
          ] as const).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setViewMode(key)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                viewMode === key
                  ? 'bg-[#059669] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Filter */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 mb-5">
          {viewMode === 'bulanan' ? (
            <div className="flex flex-wrap items-end gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Bulan</label>
                <select
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]"
                  value={month}
                  onChange={e => setMonth(Number(e.target.value))}
                >
                  {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tahun</label>
                <select
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]"
                  value={year}
                  onChange={e => setYear(Number(e.target.value))}
                >
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Tanggal
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#059669] w-fit"
              />
            </div>
          )}
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Hadir', value: viewMode === 'bulanan' ? totalHadir : dailyHadir, bg: 'bg-[#D1FAE5]', text: 'text-[#065F46]', border: 'border-[#059669]/20' },
            { label: 'Izin',  value: viewMode === 'bulanan' ? totalIzin  : dailyIzin,  bg: 'bg-[#DBEAFE]', text: 'text-[#1E40AF]', border: 'border-blue-200' },
            { label: 'Sakit', value: viewMode === 'bulanan' ? totalSakit : dailySakit, bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]', border: 'border-amber-200' },
            { label: 'Alpa',  value: viewMode === 'bulanan' ? totalAlpa  : dailyAlpa,  bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]', border: 'border-red-200' },
          ].map(({ label, value, bg, text, border }) => (
            <div key={label} className={`${bg} border ${border} rounded-2xl p-3 text-center`}>
              <p className={`text-2xl font-black ${text}`}>{value}</p>
              <p className={`text-xs font-semibold ${text} opacity-70 mt-0.5`}>{label}</p>
            </div>
          ))}
        </div>

        {/* Tabel */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-10 text-center">
              <div className="w-8 h-8 border-2 border-[#059669] border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : viewMode === 'bulanan' ? (
            <RecapTable recap={recap} />
          ) : (
            <DailyRecapTable
              students={students}
              attendance={attendance}
              date={date}
            />
          )}
        </div>
      </div>
    </div>
  )
}
