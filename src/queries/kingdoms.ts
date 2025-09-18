import { getKingdom, updateKingdom, uploadLogo } from '@/api/kingdoms'
import { qc, qk } from '@/lib/query'
import type { TablesUpdate } from '@/types/supabase'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useKingdom = (k: number) =>
  useQuery({
    queryKey: qk.kingdom(k),
    queryFn: () => getKingdom(k),
    enabled: !!k,
  })

export const useUpdateKingdom = (k: number) => {
  return useMutation({
    mutationFn: (patch: TablesUpdate<'kingdoms'>) => updateKingdom(k, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.kingdom(k) }),
  })
}

export const useUploadLogo = (k: number) => {
  return useMutation({
    mutationFn: (file: File) => uploadLogo(k, file),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.kingdom(k) }),
  })
}
