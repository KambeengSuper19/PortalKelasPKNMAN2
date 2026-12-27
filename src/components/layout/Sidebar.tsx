'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  GraduationCap, LayoutDashboard, BookOpen, Users,
  ClipboardList, BarChart2, LogOut, ChevronDown, Menu, X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import { useClasses } from '@/hooks/useClasses'
import { useState } from 'react'

interface SidebarProps {
  activeClassId?: string
}

export function Sidebar({ activeClassId }: SidebarProps) {
  const pathname  = usePathname()
  const { profile, signOut } = useAuth()
  const { classes } = useClasses(profile?.id)
  const [classOpen,  setClassOpen]  = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeClass = classes.find(c => c.id === activeClassId)

  const classLinks = activeClassId ? [
    { href: `/guru/kelas/${activeClassId}`,         label: 'Dashboard Kelas',    icon: LayoutDashboard },
    { href: `/guru/kelas/${activeClassId}/materi`,  label: 'Materi Pembelajaran', icon: BookOpen },
    { href: `/guru/kelas/${activeClassId}/siswa`,   label: 'Data Siswa & QR',    icon: Users },
    { href: `/guru/kelas/${activeClassId}/absensi`, label: 'Absensi Harian',     icon: ClipboardList },
    { href: `/guru/kelas/${activeClassId}/rekap`,   label: 'Rekap & Export',     icon: BarChart2 },
  ] : []

  /* ── single nav link ── */
  const NavLink = ({ href, label, icon: Icon, indent = false }: {
    href: string; label: string; icon: React.ElementType; indent?: boolean
  }) => {
    const active = pathname === href
    return (
      <Link
        href={href}
        onClick={() => setMobileOpen(false)}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium',
          'transition-all duration-150 group',
          indent && 'ml-2',
          active
            ? 'bg-[#059669]/10 text-[#059669] font-semibold'
            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
        )}
      >
        <div className={cn(
          'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150',
          active ? 'bg-[#059669] shadow-sm shadow-[#059669]/30' : 'bg-slate-100 group-hover:bg-slate-200'
        )}>
          <Icon className={cn('w-3.5 h-3.5', active ? 'text-white' : 'text-slate-500')} />
        </div>
        <span className="truncate">{label}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0" />}
      </Link>
    )
  }

  /* ── inner sidebar content ── */
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center shadow-sm">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-black text-[#1E293B]">Portal Kelas</p>
          <p className="text-xs text-slate-400 truncate">{profile?.school_name ?? 'PKN Digital'}</p>
        </div>
      </div>

      {/* Profile chip */}
      <div className="px-4 pt-4 pb-3 shrink-0">
        <div className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-100">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center shrink-0 text-white text-xs font-bold">
            {(profile?.full_name ?? 'G')[0].toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#1E293B] truncate">{profile?.full_name ?? 'Guru'}</p>
            <p className="text-[11px] text-slate-400 truncate">{profile?.email}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-1 overflow-y-auto space-y-0.5">
        {/* Section: Utama */}
        <p className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Utama</p>
        <NavLink href="/guru" label="Semua Kelas" icon={LayoutDashboard} />

        {/* Section: Kelas */}
        <div className="mt-3">
          <button
            onClick={() => setClassOpen(v => !v)}
            className="flex items-center justify-between w-full px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            <span>Pilih Kelas</span>
            <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', classOpen && 'rotate-180')} />
          </button>

          <div className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            classOpen ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
          )}>
            <div className="mt-0.5 space-y-0.5 max-h-52 overflow-y-auto pr-0.5">
              {classes.map(cls => (
                <Link
                  key={cls.id}
                  href={`/guru/kelas/${cls.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150',
                    cls.id === activeClassId
                      ? 'bg-[#059669]/10 text-[#059669] font-semibold'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  )}
                >
                  <div className={cn(
                    'w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-black',
                    cls.id === activeClassId ? 'bg-[#059669] text-white' : 'bg-slate-100 text-slate-500'
                  )}>
                    {cls.class_name[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate">{cls.class_name}</p>
                    <p className="text-[10px] opacity-60 truncate">{cls.subject_name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Section: Menu kelas aktif */}
        {activeClass && (
          <div className="mt-3">
            <p className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">
              {activeClass.class_name}
            </p>
            <div className="space-y-0.5">
              {classLinks.map(({ href, label, icon }) => (
                <NavLink key={href} href={href} label={label} icon={icon} indent />
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-slate-100 shrink-0">
        <button
          onClick={signOut}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 active:scale-95 transition-all duration-150"
        >
          <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
            <LogOut className="w-3.5 h-3.5 text-red-400" />
          </div>
          Keluar
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-slate-100 min-h-screen shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile: hamburger button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3 left-3 z-40 w-9 h-9 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center active:scale-95 transition-all"
      >
        <Menu className="w-4 h-4 text-slate-600" />
      </button>

      {/* Mobile: drawer overlay */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-72 bg-white shadow-2xl animate-fade-up flex flex-col">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center active:scale-95 transition-all"
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  )
}
