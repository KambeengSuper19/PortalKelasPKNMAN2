import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { pin } = body as { pin: string }

    if (!pin || typeof pin !== 'string') {
      return NextResponse.json({ success: false, message: 'PIN tidak valid.' }, { status: 400 })
    }

    const adminPass = process.env.ADMIN_PASS
    if (!adminPass) {
      // Env var tidak dikonfigurasi di server
      return NextResponse.json({ success: false, message: 'Konfigurasi server bermasalah.' }, { status: 500 })
    }

    const isValid = pin === adminPass

    if (isValid) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json({ success: false, message: 'Sandi operator salah.' }, { status: 401 })
    }
  } catch {
    return NextResponse.json({ success: false, message: 'Permintaan tidak valid.' }, { status: 400 })
  }
}
