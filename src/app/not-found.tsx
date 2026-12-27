import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="text-center max-w-sm">
        <p className="text-7xl font-black text-[#059669] mb-4">404</p>
        <h1 className="text-xl font-bold text-slate-800 mb-2">Halaman Tidak Ditemukan</h1>
        <p className="text-sm text-slate-500 mb-6">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan.
        </p>
        <Link href="/">
          <Button variant="primary">
            <Home className="w-4 h-4" />
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </div>
  )
}
