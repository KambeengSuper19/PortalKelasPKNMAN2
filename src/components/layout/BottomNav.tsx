'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, QrCode, BarChart2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BottomNavProps {
  classId: string
}

export function BottomNav({ classId }: BottomNavProps) {
  const pathname = usePathname()

  const links = [
    { href: `/siswa/${classId}`,       label: 'Materi',     icon: BookOpen, exact: true,  featured: false },
    { href: `/siswa/${classId}/qr`,    label: 'QR Saya',    icon: QrCode,   exact: false, featured: true  },
    { href: `/siswa/${classId}/rekap`, label: 'Rekap',      icon: BarChart2,exact: false, featured: false },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-100 safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-4">
        {links.map(({ href, label, icon: Icon, exact, featured }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href)

          if (featured) {
            return (
              <Link key={href} href={href} className="flex flex-col items-center -mt-5 gap-1">
                <div className={cn(
                  'w-13 h-13 w-14 h-14 rounded-full flex items-center justify-center',
                  'shadow-lg shadow-blue-200/60 transition-all duration-200 active:scale-90',
                  isActive ? 'bg-[#1D4ED8]' : 'bg-[#2563EB]'
                )}>
                  <QrCode className="w-6 h-6 text-white" />
                </div>
                <span className={cn('text-[11px] font-semibold', isActive ? 'text-[#2563EB]' : 'text-slate-400')}>
                  {label}
                </span>
              </Link>
            )
          }

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-1 px-5 py-2 rounded-2xl',
                'transition-all duration-200 active:scale-90',
                isActive ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
              )}
            >
              <Icon className={cn('w-5 h-5 transition-all duration-200', isActive ? 'text-[#2563EB]' : 'text-slate-400')} />
              <span className={cn('text-[11px] font-semibold', isActive ? 'text-[#2563EB]' : 'text-slate-400')}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
