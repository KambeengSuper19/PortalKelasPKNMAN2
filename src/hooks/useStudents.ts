'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { generateQRToken } from '@/lib/utils'
import type { Student } from '@/types'

export function useStudents(classId?: string) {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchStudents = useCallback(async () => {
    if (!classId) { setLoading(false); return }
    setLoading(true)
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('class_id', classId)
      .order('full_name', { ascending: true })

    if (!error && data) setStudents(data)
    setLoading(false)
  }, [classId])

  useEffect(() => {
    fetchStudents()
  }, [fetchStudents])

  const addStudent = async (payload: { class_id: string; teacher_id: string; nis?: string; full_name: string }) => {
    const { data, error } = await supabase
      .from('students')
      .insert({ ...payload, qr_token: generateQRToken() })
      .select()
      .single()

    if (!error && data) setStudents(prev => [...prev, data].sort((a, b) => a.full_name.localeCompare(b.full_name)))
    return { data, error }
  }

  const importStudents = async (
    rows: { nis?: string; full_name: string }[],
    classId: string,
    teacherId: string
  ) => {
    const payload = rows.map(r => ({
      class_id: classId,
      teacher_id: teacherId,
      nis: r.nis ?? null,
      full_name: r.full_name,
      qr_token: generateQRToken(),
    }))

    const { data, error } = await supabase.from('students').insert(payload).select()
    if (!error && data) {
      setStudents(prev => [...prev, ...data].sort((a, b) => a.full_name.localeCompare(b.full_name)))
    }
    return { data, error }
  }

  const updateStudent = async (id: string, updates: Partial<Pick<Student, 'full_name' | 'nis'>>) => {
    const { data, error } = await supabase
      .from('students')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (!error && data) setStudents(prev => prev.map(s => (s.id === id ? data : s)))
    return { data, error }
  }

  const deleteStudent = async (id: string) => {
    const { error } = await supabase.from('students').delete().eq('id', id)
    if (!error) setStudents(prev => prev.filter(s => s.id !== id))
    return { error }
  }

  return { students, loading, fetchStudents, addStudent, importStudents, updateStudent, deleteStudent }
}
