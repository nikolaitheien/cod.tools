import { supabase } from '@/lib/supabase'
import type { Tables } from '@/types/supabase'

export async function getOfficer() {
  const { data: u, error: ue } = await supabase.auth.getUser()
  if (ue) throw ue
  if (!u.user) return null

  const { data, error } = await supabase
    .from('kingdom_officers')
    .select(
      'kingdom, kingdoms ( alliance_tag, alliance_name, color_hex, logo_source, icon_key )'
    )
    .eq('user_id', u.user.id)
    .maybeSingle()

  if (error) throw error
  return data as {
    kingdom: number
    kingdoms: Pick<
      Tables<'kingdoms'>,
      | 'alliance_tag'
      | 'alliance_name'
      | 'color_hex'
      | 'logo_source'
      | 'icon_key'
    >
  } | null
}

export async function listOfficers(kingdom: number) {
  const { data, error } = await supabase.rpc('officers_for_kingdom', {
    k: kingdom,
  })
  if (error) throw error
  return (data ?? []) as {
    user_id: string
    display_name: string | null
    avatar_url: string | null
  }[]
}
