import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ToastProvider } from '@/components/ui/Toast'

export const metadata: Metadata = {
  title: 'Portal Kelas PKN — Absensi QR Digital',
  description: 'Platform manajemen kelas, materi pembelajaran, dan absensi digital berbasis QR Code.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <ToastProvider />
      </body>
    </html>
  )
}
