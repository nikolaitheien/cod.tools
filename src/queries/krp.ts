import { getActivePost, listPosts, upsertActivePost } from '@/api/krp'
import { qk } from '@/lib/query'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const useActivePost = (k: number) =>
  useQuery({
    queryKey: qk.krpActive(k),
    queryFn: () => getActivePost(k),
    enabled: !!k,
  })

export const usePosts = (k: number) =>
  useQuery({
    queryKey: qk.krpList(k),
    queryFn: () => listPosts(k),
    enabled: !!k,
  })

export const useUpsertActivePost = (k: number) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: Parameters<typeof upsertActivePost>[1]) =>
      upsertActivePost(k, p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.krpActive(k) })
      qc.invalidateQueries({ queryKey: qk.krpList(k) })
    },
  })
}
