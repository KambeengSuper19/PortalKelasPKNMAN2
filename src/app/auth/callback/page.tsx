'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Loader2 } from 'lucide-react'

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()

    // onAuthStateChange menangkap token dari URL fragment secara otomatis
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          // Upsert profil
          try {
            await supabase.from('profiles').upsert(
              {
                id: session.user.id,
                email: session.user.email!,
                full_name: session.user.user_metadata?.full_name ?? null,
              },
              { onConflict: 'id' }
            )
          } catch (e) {
            console.error('Upsert profile error:', e)
          }

          subscription.unsubscribe()
          // Redirect ke halaman utama dengan flag — modal PIN akan otomatis muncul
          // karena user sudah login tapi guru_verified belum di-set
          const isVerified = localStorage.getItem('guru_verified') === '1'
          router.replace(isVerified ? '/guru' : '/?show_guru=1')
        } else if (event === 'SIGNED_OUT') {
          subscription.unsubscribe()
          router.replace('/?error=auth_failed')
        }
      }
    )

    // Fallback: kalau event tidak datang dalam 5 detik
    const timeout = setTimeout(async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        const isVerified = localStorage.getItem('guru_verified') === '1'
        router.replace(isVerified ? '/guru' : '/?show_guru=1')
      } else {
        router.replace('/?error=auth_failed')
      }
    }, 5000)

    return () => {
      subscription.unsubscribe()
      clearTimeout(timeout)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-[#059669] animate-spin" />
        <p className="text-sm text-slate-500">Memverifikasi login Google...</p>
        <p className="text-xs text-slate-400">Mohon tunggu sebentar</p>
      </div>
    </div>
  )
}
