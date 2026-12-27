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
    { href: `/siswa/${classId}`,       label: 'Materi',      icon: BookOpen,  exact: true,  featured: false },
    { href: `/siswa/${classId}/qr`,    label: 'QR Saya',     icon: QrCode,    exact: false, featured: true  },
    { href: `/siswa/${classId}/rekap`, label: 'Rekap Absen', icon: BarChart2, exact: false, featured: false },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-md border-t border-[#E2E8F0] safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {links.map(({ href, label, icon: Icon, exact, featured }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href)

          if (featured) {
            return (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center -mt-6 gap-1"
              >
                <div
                  className={cn(
                    'w-14 h-14 rounded-full flex items-center justify-center',
                    'shadow-lg shadow-emerald-500/30',
                    'transition-all duration-200 active:scale-90',
                    isActive
                      ? 'bg-gradient-to-br from-[#059669] to-[#047857] scale-105'
                      : 'bg-gradient-to-br from-[#059669] to-[#047857]'
                  )}
                >
                  <QrCode className="w-7 h-7 text-white" />
                </div>
                <span className={cn(
                  'text-xs font-semibold transition-colors duration-200',
                  isActive ? 'text-[#059669]' : 'text-slate-500'
                )}>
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
                'flex flex-col items-center gap-1 py-2 px-5 rounded-2xl',
                'transition-all duration-200 active:scale-90',
                isActive ? 'bg-[#D1FAE5]' : 'hover:bg-slate-50'
              )}
            >
              <Icon
                className={cn(
                  'w-5 h-5 transition-all duration-200',
                  isActive ? 'text-[#059669] scale-110' : 'text-slate-400'
                )}
              />
              <span className={cn(
                'text-xs font-semibold transition-colors duration-200',
                isActive ? 'text-[#059669]' : 'text-slate-400'
              )}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
