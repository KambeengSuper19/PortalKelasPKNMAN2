'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'

export function GoogleLoginButton() {
  const handleLogin = async () => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        scopes: 'email profile',
      },
    })
  }

  return (
    <Button variant="outline" size="lg" onClick={handleLogin} className="w-full gap-3">
      <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
        <path d="M47.532 24.552c0-1.636-.141-3.2-.402-4.704H24.48v9.028h12.952c-.56 2.98-2.24 5.508-4.76 7.196v5.98h7.704c4.508-4.144 7.156-10.252 7.156-17.5z" fill="#4285F4"/>
        <path d="M24.48 48c6.48 0 11.912-2.144 15.88-5.808l-7.704-5.98c-2.144 1.44-4.888 2.284-8.176 2.284-6.288 0-11.616-4.248-13.516-9.952H3.004v6.168C6.956 42.788 15.108 48 24.48 48z" fill="#34A853"/>
        <path d="M10.964 28.544A14.4 14.4 0 0 1 10.2 24c0-1.584.272-3.12.764-4.544v-6.168H3.004A23.94 23.94 0 0 0 .48 24c0 3.864.924 7.516 2.524 10.712l7.96-6.168z" fill="#FBBC05"/>
        <path d="M24.48 9.504c3.544 0 6.724 1.216 9.228 3.608l6.896-6.9C36.384 2.388 30.96 0 24.48 0 15.108 0 6.956 5.212 3.004 13.288l7.96 6.168c1.9-5.704 7.228-9.952 13.516-9.952z" fill="#EA4335"/>
      </svg>
      Lanjutkan dengan Google
    </Button>
  )
}
