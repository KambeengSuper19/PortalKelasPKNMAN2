'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Material } from '@/types'

export function useMaterials(classId?: string) {
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchMaterials = useCallback(async () => {
    if (!classId) { setLoading(false); return }
    setLoading(true)
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('class_id', classId)
      .order('created_at', { ascending: false })

    if (!error && data) setMaterials(data)
    setLoading(false)
  }, [classId])

  useEffect(() => {
    fetchMaterials()
  }, [fetchMaterials])

  const addMaterial = async (payload: Omit<Material, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('materials')
      .insert(payload)
      .select()
      .single()

    if (!error && data) setMaterials(prev => [data, ...prev])
    return { data, error }
  }

  const updateMaterial = async (id: string, updates: Partial<Omit<Material, 'id' | 'teacher_id' | 'class_id' | 'created_at'>>) => {
    const { data, error } = await supabase
      .from('materials')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (!error && data) setMaterials(prev => prev.map(m => (m.id === id ? data : m)))
    return { data, error }
  }

  const deleteMaterial = async (id: string) => {
    const { error } = await supabase.from('materials').delete().eq('id', id)
    if (!error) setMaterials(prev => prev.filter(m => m.id !== id))
    return { error }
  }

  return { materials, loading, fetchMaterials, addMaterial, updateMaterial, deleteMaterial }
}
