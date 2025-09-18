import { supabase } from '@/lib/supabase'
import type { TablesUpdate } from '@/types/supabase'

export async function getKingdom(kingdom: number) {
  const { data, error } = await supabase
    .from('kingdoms')
    .select('*')
    .eq('kingdom', kingdom)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function updateKingdom(
  kingdom: number,
  patch: TablesUpdate<'kingdoms'>
) {
  const { data, error } = await supabase
    .from('kingdoms')
    .update(patch)
    .eq('kingdom', kingdom)
    .select('*')
    .maybeSingle()
  if (error) throw error
  return data
}

export async function uploadLogo(kingdom: number, file: File) {
  const path = `${kingdom}/logo.webp`
  const up = await supabase.storage.from('kingdom-logos').upload(path, file, {
    contentType: 'image/webp',
    upsert: true,
    cacheControl: '3600',
  })
  if (up.error) throw up.error
  return updateKingdom(kingdom, { logo_source: 'uploaded', icon_key: null })
}

export function getKingdomLogoPublicUrl(kingdom: number) {
  const path = `${kingdom}/logo.webp`
  const { data } = supabase.storage.from('kingdom-logos').getPublicUrl(path)
  return data.publicUrl
}
