import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Users, BookOpen, ClipboardList, BarChart2, QrCode, ArrowRight, Key, Hash } from 'lucide-react'

interface Props { params: { classId: string } }

export default async function ClassDetailPage({ params }: Props) {
  const supabase = createClient()

  const { data: cls } = await supabase
    .from('classes').select('*').eq('id', params.classId).single()
  if (!cls) notFound()

  const { count: studentCount } = await supabase
    .from('students').select('*', { count: 'exact', head: true }).eq('class_id', params.classId)

  const today = new Date().toISOString().split('T')[0]
  const { count: hadirCount } = await supabase
    .from('attendance').select('*', { count: 'exact', head: true })
    .eq('class_id', params.classId).eq('attendance_date', today).eq('status', 'Hadir')

  const menus = [
    { href: `/guru/kelas/${params.classId}/materi`,  label: 'Materi Pembelajaran', desc: 'Kelola dan bagikan materi ke siswa', icon: BookOpen,     iconBg: 'bg-blue-50',    iconColor: 'text-blue-600' },
    { href: `/guru/kelas/${params.classId}/siswa`,   label: 'Data Siswa & QR',     desc: 'Tambah siswa, cetak kartu QR',     icon: Users,         iconBg: 'bg-emerald-50', iconColor: 'text-[#059669]' },
    { href: `/guru/kelas/${params.classId}/absensi`, label: 'Absensi Harian',      desc: 'Manual atau scan QR Code',         icon: QrCode,        iconBg: 'bg-amber-50',   iconColor: 'text-amber-600' },
    { href: `/guru/kelas/${params.classId}/rekap`,   label: 'Rekap & Export',      desc: 'Laporan bulanan, export Excel',    icon: BarChart2,     iconBg: 'bg-violet-50',  iconColor: 'text-violet-600' },
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Page header */}
      <div className="bg-white border-b border-slate-100 px-6 py-5 md:px-8">
        <div className="max-w-4xl mx-auto pl-8 md:pl-0">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{cls.subject_name}</p>
          <h1 className="text-xl font-black text-[#1E293B] mt-0.5">{cls.class_name}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 space-y-5">

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Siswa',   value: studentCount ?? 0, icon: Users,         iconBg: 'bg-emerald-50', iconColor: 'text-[#059669]' },
            { label: 'Hadir Hari Ini', value: hadirCount ?? 0,  icon: ClipboardList, iconBg: 'bg-blue-50',    iconColor: 'text-blue-600' },
            { label: 'Kode Akses',    value: null,               icon: Key,           iconBg: 'bg-amber-50',   iconColor: 'text-amber-600' },
          ].map(({ label, value, icon: Icon, iconBg, iconColor }) => (
            <div key={label} className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
              <div className="min-w-0">
                {value !== null ? (
                  <p className="text-xl font-black text-[#1E293B]">{value}</p>
                ) : (
                  <p className="text-sm font-black text-[#1E293B] font-mono truncate">{cls.student_access_code}</p>
                )}
                <p className="text-[11px] text-slate-400 truncate">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Menu grid */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <Hash className="w-3 h-3" /> Menu Kelola
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {menus.map(({ href, label, desc, icon: Icon, iconBg, iconColor }, i) => (
              <Link
                key={href}
                href={href}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 active:scale-98 transition-all duration-200 group animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg} transition-transform duration-200 group-hover:scale-110`}>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#1E293B] text-sm">{label}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{desc}</p>
                </div>
                <div className="w-7 h-7 rounded-lg bg-slate-50 group-hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
