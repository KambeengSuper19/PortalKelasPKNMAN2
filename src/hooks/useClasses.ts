'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Class } from '@/types'

export function useClasses(teacherId?: string) {
  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchClasses = useCallback(async () => {
    setLoading(true)
    let query = supabase.from('classes').select('*').order('created_at', { ascending: false })
    if (teacherId) query = query.eq('teacher_id', teacherId)

    const { data, error } = await query
    if (!error && data) setClasses(data)
    setLoading(false)
  }, [teacherId])

  useEffect(() => {
    fetchClasses()
  }, [fetchClasses])

  const addClass = async (payload: Omit<Class, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('classes')
      .insert(payload)
      .select()
      .single()

    if (!error && data) {
      setClasses(prev => [data, ...prev])
    }
    return { data, error }
  }

  const updateClass = async (id: string, updates: Partial<Omit<Class, 'id' | 'teacher_id' | 'created_at'>>) => {
    const { data, error } = await supabase
      .from('classes')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (!error && data) {
      setClasses(prev => prev.map(c => (c.id === id ? data : c)))
    }
    return { data, error }
  }

  const deleteClass = async (id: string) => {
    const { error } = await supabase.from('classes').delete().eq('id', id)
    if (!error) setClasses(prev => prev.filter(c => c.id !== id))
    return { error }
  }

  return { classes, loading, fetchClasses, addClass, updateClass, deleteClass }
}
