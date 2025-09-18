import type { Database } from '@/database/types'
import { supabase } from '@/lib/supabase'

export type PlayerRow = Database['public']['Tables']['players']['Row']
export type InsertPlayer = Database['public']['Tables']['players']['Insert']
export type UpdatePlayer = Database['public']['Tables']['players']['Update']

export async function fetchPlayers(): Promise<PlayerRow[]> {
  const { data, error } = await supabase.from('players').select('*')
  if (error) throw error
  return data ?? []
}

export async function fetchMyPlayer(userId: string): Promise<PlayerRow | null> {
  const { data, error } = await supabase
    .from('players')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return data ?? null
}

export async function createMyPlayer(
  userId: string,
  values: Omit<InsertPlayer, 'user_id' | 'id' | 'created_at' | 'updated_at'>
): Promise<PlayerRow> {
  const { data, error } = await supabase
    .from('players')
    .insert({ ...values, user_id: userId } satisfies InsertPlayer)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateMyPlayer(
  userId: string,
  changes: Omit<UpdatePlayer, 'user_id' | 'id' | 'created_at' | 'updated_at'>
): Promise<PlayerRow> {
  // One player per account => update by user_id
  const { data, error } = await supabase
    .from('players')
    .update({ ...changes } satisfies UpdatePlayer)
    .eq('user_id', userId)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteMyPlayer(
  id: string,
  userId: string
): Promise<void> {
  const { error } = await supabase
    .from('players')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
  if (error) throw error
}
