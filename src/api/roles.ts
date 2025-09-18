import { supabase } from '@/lib/supabase'
import { useQuery } from '@tanstack/react-query'

export function useIsOfficer() {
  return useQuery({
    queryKey: ['me', 'isOfficer'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', (await supabase.auth.getUser()).data.user?.id ?? '')
        .maybeSingle()
      if (error) throw error
      return data?.role === 'Officer'
    },
  })
}
