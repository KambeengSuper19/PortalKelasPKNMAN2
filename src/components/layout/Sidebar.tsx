'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  GraduationCap, LayoutDashboard, BookOpen, Users,
  ClipboardList, BarChart2, LogOut, ChevronDown, Menu, X, Layers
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
    { href: `/guru/kelas/${activeClassId}/materi`,  label: 'Materi',             icon: BookOpen },
    { href: `/guru/kelas/${activeClassId}/siswa`,   label: 'Data Siswa & QR',    icon: Users },
    { href: `/guru/kelas/${activeClassId}/absensi`, label: 'Absensi Harian',     icon: ClipboardList },
    { href: `/guru/kelas/${activeClassId}/rekap`,   label: 'Rekap & Export',     icon: BarChart2 },
  ] : []

  const NavLink = ({ href, label, icon: Icon, indent = false }: {
    href: string; label: string; icon: React.ElementType; indent?: boolean
  }) => {
    const active = pathname === href
    return (
      <Link
        href={href}
        onClick={() => setMobileOpen(false)}
        className={cn(
          'flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all duration-150',
          indent && 'ml-3',
          active
            ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
            : 'text-slate-500 hover:bg-slate-50 hover:text-[#0F172A] font-medium'
        )}
      >
        <div className={cn(
          'w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150',
          active ? 'bg-[#2563EB] shadow-sm shadow-blue-200' : 'bg-transparent'
        )}>
          <Icon className={cn('w-3.5 h-3.5', active ? 'text-white' : 'text-slate-400')} />
        </div>
        <span className="truncate text-sm">{label}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />}
      </Link>
    )
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-slate-100 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-sm shadow-blue-200">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-black text-[#0F172A] tracking-tight">Portal Kelas</p>
          <p className="text-[11px] text-slate-400 truncate">{profile?.school_name ?? 'PKN Digital'}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        {/* Utama */}
        <p className="px-3 mb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Menu</p>
        <NavLink href="/guru" label="Semua Kelas" icon={LayoutDashboard} />

        {/* Kelas */}
        <div className="mt-4">
          <button
            onClick={() => setClassOpen(v => !v)}
            className="flex items-center justify-between w-full px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors rounded-lg"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3 h-3" /> Pilih Kelas
            </span>
            <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', classOpen && 'rotate-180')} />
          </button>

          <div className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            classOpen ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
          )}>
            <div className="mt-1 space-y-0.5 max-h-52 overflow-y-auto">
              {classes.map(cls => (
                <Link
                  key={cls.id}
                  href={`/guru/kelas/${cls.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-150',
                    cls.id === activeClassId
                      ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-[#0F172A] font-medium'
                  )}
                >
                  <div className={cn(
                    'w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-black',
                    cls.id === activeClassId ? 'bg-[#2563EB] text-white shadow-sm' : 'bg-slate-100 text-slate-500'
                  )}>
                    {cls.class_name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{cls.class_name}</p>
                    <p className="text-[10px] opacity-60 truncate">{cls.subject_name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Menu kelas aktif */}
        {activeClass && (
          <div className="mt-4">
            <p className="px-3 mb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">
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

      {/* Profile + Logout */}
      <div className="px-3 pb-4 border-t border-slate-100 shrink-0 pt-3">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-100 mb-2">
          <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center shrink-0 text-white text-xs font-bold shadow-sm">
            {(profile?.full_name ?? 'G')[0].toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#0F172A] truncate">{profile?.full_name ?? 'Guru'}</p>
            <p className="text-[10px] text-slate-400 truncate">{profile?.email}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-[#EF4444] active:scale-95 transition-all duration-150"
        >
          <div className="w-6 h-6 rounded-lg bg-transparent flex items-center justify-center">
            <LogOut className="w-3.5 h-3.5" />
          </div>
          Keluar
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-white border-r border-slate-100 min-h-screen shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3.5 left-4 z-40 w-8 h-8 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center active:scale-90 transition-all"
      >
        <Menu className="w-4 h-4 text-slate-600" />
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-64 bg-white shadow-2xl animate-fade-up flex flex-col">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-xl bg-slate-100 flex items-center justify-center active:scale-90 transition-all"
            >
              <X className="w-3.5 h-3.5 text-slate-600" />
            </button>
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  )
}
