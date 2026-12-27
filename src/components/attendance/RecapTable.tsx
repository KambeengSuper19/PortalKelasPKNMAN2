import { cn } from '@/lib/utils'
import type { AttendanceRecap } from '@/types'

interface RecapTableProps {
  recap: AttendanceRecap[]
}

export function RecapTable({ recap }: RecapTableProps) {
  if (recap.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="text-sm">Belum ada data absensi untuk periode ini.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-[#E2E8F0]">
            <th className="text-left px-4 py-3 font-semibold text-slate-500 w-10">No</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 hidden sm:table-cell">NIS</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500">Nama Siswa</th>
            <th className="text-center px-3 py-3 font-bold text-[#065F46] bg-[#D1FAE5]/40">H</th>
            <th className="text-center px-3 py-3 font-bold text-[#1E40AF] bg-[#DBEAFE]/40">I</th>
            <th className="text-center px-3 py-3 font-bold text-[#92400E] bg-[#FEF3C7]/40">S</th>
            <th className="text-center px-3 py-3 font-bold text-[#991B1B] bg-[#FEE2E2]/40">A</th>
            <th className="text-center px-3 py-3 font-semibold text-slate-500">Total</th>
            <th className="text-center px-4 py-3 font-semibold text-slate-500">% Hadir</th>
          </tr>
        </thead>
        <tbody>
          {recap.map((item, idx) => {
            const pct = item.percentage
            const pctColor = pct >= 75 ? 'text-[#065F46]' : pct >= 50 ? 'text-[#92400E]' : 'text-[#991B1B]'
            const pctBg   = pct >= 75 ? 'bg-[#D1FAE5]' : pct >= 50 ? 'bg-[#FEF3C7]' : 'bg-[#FEE2E2]'

            return (
              <tr key={item.student.id} className="border-b border-[#E2E8F0] hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
                <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{item.student.nis ?? '-'}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{item.student.full_name}</td>
                <td className="px-3 py-3 text-center bg-[#D1FAE5]/20">
                  <span className="font-bold text-[#065F46]">{item.hadir}</span>
                </td>
                <td className="px-3 py-3 text-center bg-[#DBEAFE]/20">
                  <span className="font-bold text-[#1E40AF]">{item.izin}</span>
                </td>
                <td className="px-3 py-3 text-center bg-[#FEF3C7]/20">
                  <span className="font-bold text-[#92400E]">{item.sakit}</span>
                </td>
                <td className="px-3 py-3 text-center bg-[#FEE2E2]/20">
                  <span className="font-bold text-[#991B1B]">{item.alpa}</span>
                </td>
                <td className="px-3 py-3 text-center text-slate-500 font-medium">{item.total}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn('px-2.5 py-1 rounded-full text-xs font-bold', pctBg, pctColor)}>
                    {pct.toFixed(1)}%
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
