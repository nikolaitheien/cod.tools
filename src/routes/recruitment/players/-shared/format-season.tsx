import type { Database } from '@/database/types'

export function formatSeason(
  s?: Database['public']['Tables']['players']['Row']['season']
): string {
  if (!s) return '—'
  if (s.startsWith('season_')) {
    const n = s.slice('season_'.length)
    return `Season ${n}`
  }
  if (s.startsWith('sos_')) {
    const n = s.slice('sos_'.length)
    return `SoS ${n}`
  }
  return s
    .split('_')
    .map((t) =>
      t.length <= 3 ? t.toUpperCase() : t[0].toUpperCase() + t.slice(1)
    )
    .join(' ')
}
