import { playersKeys } from '@/api/query-keys'
import {
  createMyPlayer,
  deleteMyPlayer,
  fetchMyPlayer,
  fetchPlayers,
  updateMyPlayer,
  type PlayerRow,
} from '@/database/players'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export function usePlayersQuery() {
  return useQuery({
    queryKey: playersKeys.list(),
    queryFn: fetchPlayers,
    staleTime: 30_000,
  })
}

export function useMyPlayerQuery(userId: string, enabled = true) {
  return useQuery({
    queryKey: playersKeys.detail(userId),
    queryFn: () => fetchMyPlayer(userId),
    enabled,
    staleTime: 30_000,
  })
}

export function useCreateMyPlayerMutation(
  userId: string,
  opts?: {
    onSuccess?: (row: PlayerRow) => void
    onError?: (error: unknown, vars: unknown) => void
  }
) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Parameters<typeof createMyPlayer>[1]) =>
      createMyPlayer(userId, payload),
    onSuccess: (row) => {
      // refresh list + detail
      qc.invalidateQueries({ queryKey: playersKeys.list() })
      qc.setQueryData(playersKeys.detail(userId), row)
      opts?.onSuccess?.(row)
    },
    onError: (err, vars) => {
      opts?.onError?.(err, vars)
    },
  })
}

export function useUpdateMyPlayerMutation(
  userId: string,
  opts?: {
    onSuccess?: (row: PlayerRow) => void
    onError?: (error: unknown, vars: unknown) => void
  }
) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (changes: Parameters<typeof updateMyPlayer>[1]) =>
      updateMyPlayer(userId, changes),
    onSuccess: (row) => {
      // refresh list + detail
      qc.invalidateQueries({ queryKey: playersKeys.list() })
      qc.setQueryData(playersKeys.detail(userId), row)
      opts?.onSuccess?.(row)
    },
    onError: (err, vars) => {
      opts?.onError?.(err, vars)
    },
  })
}

export function useDeleteMyPlayerMutation(
  userId: string,
  opts?: {
    onSuccess?: (deletedId: string) => void
    onError?: (error: unknown, id: string) => void
  }
) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await deleteMyPlayer(id, userId)
      return id
    },
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: playersKeys.list() })
      const prev = qc.getQueryData<PlayerRow[]>(playersKeys.list()) ?? []
      qc.setQueryData<PlayerRow[]>(
        playersKeys.list(),
        prev.filter((p) => p.id !== id)
      )
      return { prev }
    },
    onError: (err, id, ctx) => {
      if (ctx?.prev) qc.setQueryData(playersKeys.list(), ctx.prev)
      opts?.onError?.(err, id)
    },
    onSuccess: (deletedId) => {
      opts?.onSuccess?.(deletedId)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: playersKeys.list() })
    },
  })
}
