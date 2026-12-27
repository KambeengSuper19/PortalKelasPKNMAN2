'use client'

import { useState, useEffect } from 'react'
import { BarChart2, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { useStudents } from '@/hooks/useStudents'
import { useAttendance } from '@/hooks/useAttendance'
import { formatDateShort } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Attendance } from '@/types'

interface Props { params: { classId: string } }

export default function SiswaRekapPage({ params }: Props) {
  const { students, loading } = useStudents(params.classId)
  const { getStudentAttendance } = useAttendance(params.classId)
  const [selectedId, setSelectedId] = useState<string>('')
  const [records, setRecords] = useState<Attendance[]>([])
  const [recLoading, setRecLoading] = useState(false)

  useEffect(() => {
    if (!selectedId) { setRecords([]); return }
    setRecLoading(true)
    getStudentAttendance(selectedId).then(({ data }) => {
      setRecords(data ?? [])
      setRecLoading(false)
    })
  }, [selectedId])

  const hadir = records.filter(r => r.status === 'Hadir').length
  const izin  = records.filter(r => r.status === 'Izin').length
  const sakit = records.filter(r => r.status === 'Sakit').length
  const alpa  = records.filter(r => r.status === 'Alpa').length
  const total = records.length
  const pct   = total > 0 ? (hadir / total) * 100 : 0

  const pctColor = pct >= 75 ? 'text-[#059669]' : pct >= 50 ? 'text-amber-600' : 'text-red-500'
  const pctRing  = pct >= 75 ? 'border-[#059669]' : pct >= 50 ? 'border-amber-500' : 'border-red-400'

  return (
    <div className="px-4 py-5 max-w-lg mx-auto">
      <div className="animate-fade-up">
        <h1 className="text-xl font-black text-slate-800 mb-1">Rekap Absensi</h1>
        <p className="text-sm text-slate-500 mb-5">Lihat riwayat kehadiran kamu.</p>
      </div>

      {/* Pilih nama */}
      <div className="mb-5 animate-fade-up delay-100">
        <label className="text-sm font-semibold text-slate-700 block mb-1.5">Nama Siswa</label>
        {loading ? (
          <Skeleton className="h-10 w-full" />
        ) : (
          <select
            className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#059669] bg-white"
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

      {selectedId && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-4 gap-2 mb-5 animate-fade-up delay-100">
            {[
              { label: 'Hadir', value: hadir, bg: 'bg-[#D1FAE5]', text: 'text-[#065F46]' },
              { label: 'Izin',  value: izin,  bg: 'bg-[#DBEAFE]', text: 'text-[#1E40AF]' },
              { label: 'Sakit', value: sakit, bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]' },
              { label: 'Alpa',  value: alpa,  bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]' },
            ].map(({ label, value, bg, text }) => (
              <div key={label} className={cn(bg, 'rounded-2xl p-3 text-center transition-all duration-200 hover:scale-105')}>
                <p className={cn('text-2xl font-black', text)}>{value}</p>
                <p className={cn('text-xs font-semibold opacity-80', text)}>{label}</p>
              </div>
            ))}
          </div>

          {/* Persentase */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 mb-5 flex items-center justify-between animate-fade-up delay-150">
            <div>
              <p className="text-xs text-slate-500 font-medium">Persentase Kehadiran</p>
              <p className={cn('text-3xl font-black mt-0.5', pctColor)}>{pct.toFixed(1)}%</p>
              <p className="text-xs text-slate-400 mt-0.5">{total} hari tercatat</p>
            </div>
            <div className={cn('w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all', pctRing)}>
              <TrendingUp className={cn('w-6 h-6', pctColor)} />
            </div>
          </div>

          {/* Tabel riwayat */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden animate-fade-up delay-200">
            {recLoading ? (
              <div className="p-5 flex flex-col gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : records.length === 0 ? (
              <div className="text-center py-10">
                <BarChart2 className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Belum ada catatan absensi.</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                    <th className="text-left px-4 py-3 font-semibold text-slate-500">Tanggal</th>
                    <th className="text-center px-4 py-3 font-semibold text-slate-500">Status</th>
                    <th className="text-center px-4 py-3 font-semibold text-slate-500 hidden sm:table-cell">Metode</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map(r => (
                    <tr key={r.id} className="border-b border-[#E2E8F0] hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-slate-700 font-medium">{formatDateShort(r.attendance_date)}</td>
                      <td className="px-4 py-3 text-center">
                        <Badge variant={r.status}>{r.status}</Badge>
                      </td>
                      <td className="px-4 py-3 text-center hidden sm:table-cell">
                        <span className="text-xs text-slate-400">
                          {r.scan_method === 'QR_SCAN' ? '📷 Scan QR' : '✏️ Manual'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {!selectedId && !loading && (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] animate-fade-up delay-150">
          <div className="w-14 h-14 bg-[#D1FAE5] rounded-2xl flex items-center justify-center mx-auto mb-3 animate-bounce-in">
            <BarChart2 className="w-7 h-7 text-[#059669]" />
          </div>
          <p className="text-sm text-slate-400">Pilih namamu untuk melihat rekap absensi.</p>
        </div>
      )}
    </div>
  )
}
