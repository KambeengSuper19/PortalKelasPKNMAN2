import { Sidebar } from '@/components/layout/Sidebar'

export default function GuruLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      {/* Konten utama — padding kiri lebih pada mobile untuk hamburger */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-0 pl-0">
        {children}
      </div>
    </div>
  )
}
