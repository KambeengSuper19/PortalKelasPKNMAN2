'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Attendance, AttendanceRecap, AttendanceStatus, Student } from '@/types'

export function useAttendance(classId?: string) {
  const [attendance, setAttendance] = useState<Attendance[]>([])
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const fetchAttendanceByDate = useCallback(async (date: string) => {
    if (!classId) return
    setLoading(true)
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('class_id', classId)
      .eq('attendance_date', date)

    if (!error && data) setAttendance(data)
    setLoading(false)
  }, [classId])

  const upsertAttendance = async (payload: {
    class_id: string
    student_id: string
    teacher_id: string
    attendance_date: string
    status: AttendanceStatus
    scan_method: 'QR_SCAN' | 'MANUAL'
  }) => {
    const { data, error } = await supabase
      .from('attendance')
      .upsert(payload, { onConflict: 'student_id,attendance_date' })
      .select()
      .single()

    if (!error && data) {
      setAttendance(prev => {
        const exists = prev.find(a => a.student_id === data.student_id && a.attendance_date === data.attendance_date)
        if (exists) return prev.map(a => (a.id === exists.id ? data : a))
        return [...prev, data]
      })
    }

    return { data, error }
  }

  const upsertBulkAttendance = async (
    records: {
      class_id: string
      student_id: string
      teacher_id: string
      attendance_date: string
      status: AttendanceStatus
      scan_method: 'QR_SCAN' | 'MANUAL'
    }[]
  ) => {
    const { data, error } = await supabase
      .from('attendance')
      .upsert(records, { onConflict: 'student_id,attendance_date' })
      .select()

    if (!error && data) {
      setAttendance(data)
    }
    return { data, error }
  }

  const getRecap = useCallback(async (
    students: Student[],
    year: number,
    month: number
  ): Promise<AttendanceRecap[]> => {
    if (!classId || students.length === 0) return []

    const startDate = `${year}-${String(month).padStart(2, '0')}-01`
    const endDate = new Date(year, month, 0).toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('class_id', classId)
      .gte('attendance_date', startDate)
      .lte('attendance_date', endDate)

    if (error || !data) return []

    return students.map(student => {
      const records = data.filter(a => a.student_id === student.id)
      const hadir = records.filter(a => a.status === 'Hadir').length
      const izin  = records.filter(a => a.status === 'Izin').length
      const sakit = records.filter(a => a.status === 'Sakit').length
      const alpa  = records.filter(a => a.status === 'Alpa').length
      const total = hadir + izin + sakit + alpa
      const percentage = total > 0 ? (hadir / total) * 100 : 0

      return { student, hadir, izin, sakit, alpa, total, percentage }
    })
  }, [classId])

  const getStudentAttendance = async (studentId: string) => {
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('student_id', studentId)
      .order('attendance_date', { ascending: false })

    return { data: data as Attendance[] | null, error }
  }

  return {
    attendance,
    loading,
    fetchAttendanceByDate,
    upsertAttendance,
    upsertBulkAttendance,
    getRecap,
    getStudentAttendance,
  }
}
