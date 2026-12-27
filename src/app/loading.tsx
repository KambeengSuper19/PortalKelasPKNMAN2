import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-[#059669] animate-spin" />
        <p className="text-sm text-slate-400">Memuat...</p>
      </div>
    </div>
  )
}
