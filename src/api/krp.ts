import { supabase } from '@/lib/supabase'

export async function getActivePost(kingdom: number) {
  const { data, error } = await supabase
    .from('kingdom_recruitment_posts')
    .select('*')
    .eq('kingdom', kingdom)
    .eq('is_active', true)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function listPosts(kingdom: number) {
  const { data, error } = await supabase
    .from('kingdom_recruitment_posts')
    .select('*')
    .eq('kingdom', kingdom)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function upsertActivePost(
  kingdom: number,
  payload: Partial<{
    short_description: string | null
    description_md: string | null
    power: number
    power_requirement: number | null
    season: any
    troop_types: any[] | null
    contact_ign: string | null
    is_active: boolean
  }>
) {
  // try insert; if conflict, update existing active
  const ins = await supabase
    .from('kingdom_recruitment_posts')
    .insert({ kingdom, is_active: true, ...payload })
    .select('*')
    .maybeSingle()

  if (!ins.error) return ins.data

  const { data, error } = await supabase
    .from('kingdom_recruitment_posts')
    .update({ ...payload, is_active: true })
    .eq('kingdom', kingdom)
    .eq('is_active', true)
    .select('*')
    .maybeSingle()
  if (error) throw error
  return data
}
