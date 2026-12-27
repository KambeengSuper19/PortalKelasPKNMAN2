import { ExternalLink, Youtube, FileText, Image, HardDrive, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { Material } from '@/types'

interface MaterialCardProps {
  material: Material
  mode?: 'guru' | 'siswa'
  onEdit?: (material: Material) => void
  onDelete?: (material: Material) => void
  index?: number
}

const resourceConfig = {
  youtube: { icon: Youtube,   color: 'text-red-500',    bg: 'bg-red-50',    border: 'border-red-100',    label: 'YouTube' },
  gdrive:  { icon: HardDrive, color: 'text-blue-500',   bg: 'bg-blue-50',   border: 'border-blue-100',   label: 'Google Drive' },
  pdf:     { icon: FileText,  color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100', label: 'PDF' },
  canva:   { icon: Image,     color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100', label: 'Canva' },
}

const delays = ['delay-50', 'delay-100', 'delay-150', 'delay-200', 'delay-250', 'delay-300']

export function MaterialCard({ material, mode = 'siswa', onEdit, onDelete, index = 0 }: MaterialCardProps) {
  const cfg  = material.resource_type ? resourceConfig[material.resource_type] : null
  const Icon = cfg?.icon ?? FileText

  return (
    <div className={cn(
      'bg-white rounded-2xl border border-[#E2E8F0] flex flex-col gap-3 p-5 group',
      'shadow-sm hover:shadow-lg hover:-translate-y-1',
      'transition-all duration-200 ease-out',
      'animate-fade-up',
      delays[index % delays.length]
    )}>
      <div className="flex items-start justify-between gap-2">
        <div className={cn(
          'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0',
          'transition-transform duration-200 group-hover:scale-110',
          cfg?.bg ?? 'bg-slate-100',
          cfg?.border ?? 'border-slate-200'
        )}>
          <Icon className={cn('w-5 h-5', cfg?.color ?? 'text-slate-500')} />
        </div>
        <Badge variant="blue">{material.chapter}</Badge>
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-slate-800 line-clamp-2 leading-snug">
          {material.title}
        </h3>
        {material.description && (
          <p className="text-sm text-slate-500 mt-1 line-clamp-2">{material.description}</p>
        )}
      </div>

      <div className="flex items-center gap-2 mt-auto">
        <a href={material.resource_url} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button variant="primary" size="sm" className="w-full">
            <ExternalLink className="w-3.5 h-3.5" />
            Buka Materi
          </Button>
        </a>
        {mode === 'guru' && (
          <>
            <Button variant="ghost" size="sm" onClick={() => onEdit?.(material)}
              className="hover:bg-slate-100 rounded-xl">
              <Pencil className="w-4 h-4 text-slate-500" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onDelete?.(material)}
              className="hover:bg-red-50 rounded-xl">
              <Trash2 className="w-4 h-4 text-red-400" />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
