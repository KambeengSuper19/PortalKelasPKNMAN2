'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import type { Class } from '@/types'

interface ClassSwitcherProps {
  classes: Class[]
  currentClassId?: string
  basePath?: string
}

export default function ClassSwitcher({
  classes,
  currentClassId,
  basePath = '/guru/kelas',
}: ClassSwitcherProps) {
  if (classes.length === 0) return null

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {classes.map((cls) => (
        <Link
          key={cls.id}
          href={`${basePath}/${cls.id}`}
          className={cn(
            'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
            currentClassId === cls.id
              ? 'bg-[#059669] text-white'
              : 'bg-white text-gray-600 border border-[#E2E8F0] hover:border-[#059669] hover:text-[#059669]'
          )}
        >
          {cls.class_name}
        </Link>
      ))}
    </div>
  )
}
