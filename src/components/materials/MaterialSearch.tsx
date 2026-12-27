'use client'

import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/Input'

interface MaterialSearchProps {
  value: string
  onChange: (v: string) => void
}

export function MaterialSearch({ value, onChange }: MaterialSearchProps) {
  return (
    <Input
      placeholder="Cari judul atau bab..."
      value={value}
      onChange={e => onChange(e.target.value)}
      leftIcon={<Search className="w-4 h-4" />}
      rightIcon={
        value ? (
          <button onClick={() => onChange('')} className="text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        ) : undefined
      }
    />
  )
}
