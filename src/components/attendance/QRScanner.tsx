'use client'

import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { CheckCircle2, Loader2 } from 'lucide-react'
import type { Student, AttendanceStatus } from '@/types'

interface QRScannerProps {
  classId: string
  teacherId: string
  date: string
  students: Student[]
  onScanned?: (student: Student) => void
}

export function QRScanner({ classId, teacherId, date, students, onScanned }: QRScannerProps) {
  const scannerRef = useRef<unknown>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [lastScanned, setLastScanned] = useState<Student | null>(null)
  const [processing, setProcessing] = useState(false)
  const supabase = createClient()

  // Beep menggunakan Web Audio API
  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.3)
    } catch { /* ignore */ }
  }

  useEffect(() => {
    let scanner: { stop: () => Promise<void> } | null = null

    const initScanner = async () => {
      const { Html5Qrcode } = await import('html5-qrcode')
      const html5QrCode = new Html5Qrcode('qr-reader')
      scanner = html5QrCode
      scannerRef.current = html5QrCode

      await html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        async (decodedText: string) => {
          if (processing) return
          setProcessing(true)

          const student = students.find(s => s.qr_token === decodedText)
          if (!student) {
            toast.error('QR tidak dikenali. Pastikan siswa ada di daftar kelas ini.')
            setProcessing(false)
            return
          }

          const { error } = await supabase.from('attendance').upsert({
            class_id: classId,
            student_id: student.id,
            teacher_id: teacherId,
            attendance_date: date,
            status: 'Hadir' as AttendanceStatus,
            scan_method: 'QR_SCAN',
          }, { onConflict: 'student_id,attendance_date' })

          if (error) {
            toast.error(`Gagal mencatat: ${error.message}`)
          } else {
            playBeep()
            if (navigator.vibrate) navigator.vibrate(100)
            setLastScanned(student)
            toast.success(`✓ ${student.full_name} — Hadir`)
            onScanned?.(student)
          }

          setTimeout(() => setProcessing(false), 1500)
        },
        () => { /* scan error diabaikan */ }
      )
    }

    initScanner().catch(err => {
      toast.error('Gagal mengakses kamera: ' + err.message)
    })

    return () => {
      scanner?.stop().catch(() => {})
    }
  }, [classId, teacherId, date, students])

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Viewfinder */}
      <div className="relative w-full max-w-sm">
        <div
          id="qr-reader"
          ref={containerRef}
          className="w-full rounded-xl overflow-hidden border-2 border-[#059669]"
        />
        {processing && (
          <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400 text-center">
        Arahkan kamera ke QR Code siswa. Scan otomatis berjalan.
      </p>

      {/* Last scanned */}
      {lastScanned && (
        <div className="flex items-center gap-3 w-full max-w-sm bg-[#D1FAE5] rounded-xl px-4 py-3">
          <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#065F46]">{lastScanned.full_name}</p>
            <p className="text-xs text-[#059669]">NIS: {lastScanned.nis ?? '-'} — Berhasil dicatat Hadir</p>
          </div>
        </div>
      )}
    </div>
  )
}
