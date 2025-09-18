import type { Tables } from '@/database/types'
import { supabase } from '@/lib/supabase'
import { useQuery } from '@tanstack/react-query'

export type AllianceCard = Tables<'recruitment_alliances'>

export function useAlliancesQuery() {
  return useQuery({
    queryKey: ['alliances'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('recruitment_alliances')
        .select('*')
        .order('power', { ascending: false })

      if (error) throw error
      return data ?? []
    },
  })
}
