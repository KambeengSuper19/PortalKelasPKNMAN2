'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { GraduationCap, Lock, Search, BookOpen } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import AdminPinModal from '@/components/auth/AdminPinModal'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Class } from '@/types'

export default function SiswaPage() {
  const [classes, setClasses] = useState<Class[]>([])
  const [loadingClasses, setLoadingClasses] = useState(true)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [selectedClass, setSelectedClass] = useState<Class | null>(null)
  const [accessCode, setAccessCode] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [accessError, setAccessError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    const fetchClasses = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from('classes')
        .select('*')
        .order('class_name', { ascending: true })
      setClasses((data as Class[]) || [])
      setLoadingClasses(false)
    }
    fetchClasses()
  }, [])

  const filteredClasses = classes.filter(
    (c) =>
      c.class_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subject_name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleMasukKelas = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedClass) return
    if (!accessCode.trim()) {
      setAccessError('Kode akses harus diisi')
      return
    }

    setVerifying(true)
    setAccessError('')

    if (
      accessCode.trim().toUpperCase() ===
      selectedClass.student_access_code.toUpperCase()
    ) {
      sessionStorage.setItem(`class_access_${selectedClass.id}`, 'true')
      toast.success(`Berhasil masuk ke ${selectedClass.class_name}`)
      router.push(`/siswa/${selectedClass.id}`)
    } else {
      setAccessError('Kode akses salah. Silakan tanya gurumu.')
      setAccessCode('')
    }

    setVerifying(false)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#059669] rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">Portal Kelas</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAdminModal(true)}
            className="gap-2"
          >
            <Lock className="w-4 h-4" />
            Mode Guru
          </Button>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-[#059669] to-[#047857] text-white py-10 text-center px-4">
        <h2 className="text-2xl font-bold mb-2">Pilih Kelas</h2>
        <p className="text-emerald-100 text-sm">
          Masukkan kode akses dari gurumu untuk masuk ke kelas.
        </p>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kelas..."
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>

        {loadingClasses ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-[#E2E8F0] rounded-xl h-36 animate-pulse"
              />
            ))}
          </div>
        ) : filteredClasses.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📚</div>
            <p className="text-gray-500">
              {searchQuery ? 'Kelas tidak ditemukan' : 'Belum ada kelas'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClasses.map((cls) => (
              <div
                key={cls.id}
                className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all"
              >
                <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-600" />
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {cls.class_name}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5 mb-4 mt-0.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {cls.subject_name}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setSelectedClass(cls)
                      setAccessCode('')
                      setAccessError('')
                    }}
                  >
                    Masuk Kelas
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Access code modal */}
      <Modal
        isOpen={!!selectedClass}
        onClose={() => setSelectedClass(null)}
        title="Masuk ke Kelas"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setSelectedClass(null)}
              disabled={verifying}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              onClick={handleMasukKelas}
              loading={verifying}
            >
              Masuk
            </Button>
          </>
        }
      >
        {selectedClass && (
          <div className="space-y-4">
            <div className="bg-[#D1FAE5] rounded-xl p-4">
              <p className="font-semibold text-[#065F46]">
                {selectedClass.class_name}
              </p>
              <p className="text-sm text-[#059669]">
                {selectedClass.subject_name}
              </p>
            </div>
            <form onSubmit={handleMasukKelas}>
              <Input
                label="Kode Akses Kelas"
                placeholder="Masukkan kode dari gurumu"
                value={accessCode}
                onChange={(e) => {
                  setAccessCode(e.target.value.toUpperCase())
                  setAccessError('')
                }}
                error={accessError}
              />
            </form>
          </div>
        )}
      </Modal>

      <AdminPinModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
      />
    </div>
  )
}
