'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { GoogleLoginButton } from './GoogleLoginButton'
import { useAuth } from '@/hooks/useAuth'

interface AdminPinModalProps {
  open: boolean
  onClose: () => void
}

export function AdminPinModal({ open, onClose }: AdminPinModalProps) {
  const { user } = useAuth()
  const router = useRouter()
  const [pin, setPin] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [loading, setLoading] = useState(false)
  // Kalau sudah verified sebelumnya, skip PIN
  const [alreadyVerified, setAlreadyVerified] = useState(false)

  useEffect(() => {
    if (open) {
      setPin('')
      setShowPin(false)
      // Cek apakah sesi ini sudah pernah verifikasi PIN
      const verified = localStorage.getItem('guru_verified') === '1'
      setAlreadyVerified(verified)
    }
  }, [open])

  // Kalau sudah verified dan user ada, langsung ke /guru
  useEffect(() => {
    if (open && alreadyVerified && user) {
      onClose()
      router.push('/guru')
    }
  }, [open, alreadyVerified, user])

  const handleVerify = async () => {
    if (!pin.trim()) {
      toast.error('Masukkan sandi operator terlebih dahulu.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/verify-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      })
      const result = await res.json()

      if (result.success) {
        localStorage.setItem('guru_verified', '1')
        toast.success('Verifikasi berhasil! Selamat datang, Guru.')
        onClose()
        router.push('/guru')
      } else {
        toast.error(result.message ?? 'Sandi operator salah.')
        setPin('')
      }
    } catch {
      toast.error('Gagal terhubung ke server.')
    } finally {
      setLoading(false)
    }
  }

  // Step yang ditampilkan
  const step: 'google' | 'pin' | 'verified' = !user
    ? 'google'
    : alreadyVerified
      ? 'verified'
      : 'pin'

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Mode Guru"
      size="sm"
      footer={
        step === 'pin' ? (
          <>
            <Button variant="ghost" size="sm" onClick={onClose}>Batal</Button>
            <Button variant="primary" size="sm" loading={loading} onClick={handleVerify}>
              <Lock className="w-4 h-4" />
              Verifikasi
            </Button>
          </>
        ) : step === 'verified' ? (
          <>
            <Button variant="ghost" size="sm" onClick={onClose}>Batal</Button>
            <Button variant="primary" size="sm" onClick={() => { onClose(); router.push('/guru') }}>
              Buka Dashboard →
            </Button>
          </>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-5">

        {/* Ikon header */}
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#D1FAE5] mx-auto">
          <Lock className="w-6 h-6 text-[#059669]" />
        </div>

        {/* Step 1: belum login Google */}
        {step === 'google' && (
          <div className="flex flex-col gap-3 text-center">
            <div>
              <p className="font-semibold text-[#1E293B] text-sm">Login sebagai Guru</p>
              <p className="text-xs text-slate-400 mt-1">
                Gunakan akun Google sekolahmu untuk masuk.
              </p>
            </div>
            <GoogleLoginButton />
            <p className="text-xs text-slate-400">
              Setelah login Google, kamu akan diminta memasukkan sandi operator.
            </p>
          </div>
        )}

        {/* Step 2: sudah login, belum verifikasi PIN */}
        {step === 'pin' && (
          <div className="flex flex-col gap-4">
            {/* Info akun */}
            <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-4 py-3 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-[#059669] flex items-center justify-center shrink-0 text-white text-xs font-black">
                {(user?.email ?? 'G')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1E293B] truncate">{user?.email}</p>
                <p className="text-[11px] text-slate-400">Akun terverifikasi Google ✓</p>
              </div>
            </div>

            <Input
              label="Sandi Operator"
              type={showPin ? 'text' : 'password'}
              value={pin}
              onChange={e => setPin(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleVerify()}
              placeholder="Masukkan sandi operator"
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPin(v => !v)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />
            <p className="text-xs text-slate-400 text-center">
              Sandi divalidasi aman di server — tidak terlihat di kode.
            </p>
          </div>
        )}

        {/* Step 3: sudah verified sebelumnya */}
        {step === 'verified' && (
          <div className="flex flex-col items-center gap-3 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#059669]" />
            <div>
              <p className="font-semibold text-[#1E293B] text-sm">Sudah terverifikasi</p>
              <p className="text-xs text-slate-400 mt-1 truncate">{user?.email}</p>
            </div>
            <p className="text-xs text-slate-400">Langsung buka dashboard guru.</p>
          </div>
        )}

      </div>
    </Modal>
  )
}
