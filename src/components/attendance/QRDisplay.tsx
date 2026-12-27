'use client'

import { QRCodeSVG } from 'qrcode.react'

interface QRDisplayProps {
  token: string
  studentName: string
  nis?: string | null
  size?: number
}

export function QRDisplay({ token, studentName, nis, size = 250 }: QRDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="p-5 bg-white rounded-2xl border-2 border-[#E2E8F0] shadow-lg">
        <QRCodeSVG
          value={token}
          size={size}
          level="H"
          includeMargin={false}
          fgColor="#1e293b"
        />
      </div>

      <div className="text-center">
        <p className="text-xl font-bold text-slate-800">{studentName}</p>
        {nis && <p className="text-sm text-slate-500 mt-0.5">NIS: {nis}</p>}
      </div>

      <p className="text-xs text-slate-400 text-center max-w-xs">
        Tunjukkan QR ini kepada guru untuk absensi. Pastikan layar terang.
      </p>
    </div>
  )
}
