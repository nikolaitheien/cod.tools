import type { Database } from '@/database/types'

export function formatRegion(
  r?: Database['public']['Tables']['players']['Row']['region']
): string {
  if (!r) return '—'
  switch (r) {
    case 'us_east':
      return 'US East'
    case 'us_west':
      return 'US West'
    case 'europe':
      return 'Europe'
    case 'middle_east':
      return 'Middle East'
    case 'asia_east':
      return 'East Asia'
    case 'asia_south':
      return 'South Asia'
    case 'asia_southeast':
      return 'Southeast Asia'
    case 'oceania':
      return 'Oceania'
    case 'latam':
      return 'LATAM'
    case 'africa':
      return 'Africa'
    default:
      return r
  }
}
