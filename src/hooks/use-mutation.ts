import {
  useCreateMyPlayerMutation,
  useDeleteMyPlayerMutation,
  useUpdateMyPlayerMutation,
} from '@/api/players'
import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { toast } from 'sonner'

type WithToastOptions<TData, TError, TVariables, TContext> = UseMutationOptions<
  TData,
  TError,
  TVariables,
  TContext
> & {
  successMessage?: string
  errorMessage?: string
}

function useMutationWithToast<
  TData = unknown,
  TError = unknown,
  TVariables = void,
  TContext = unknown,
>(opts: WithToastOptions<TData, TError, TVariables, TContext>) {
  const m = useMutation<TData, TError, TVariables, TContext>({
    ...opts,
    onSuccess: (data, vars, ctx) => {
      if (opts.successMessage) toast.success(opts.successMessage)
      opts.onSuccess?.(data, vars, ctx)
    },
    onError: (err, vars, ctx) => {
      if (opts.errorMessage) toast.error(opts.errorMessage)
      opts.onError?.(err, vars, ctx)
    },
  })
  return m
}

export function useCreateMyPlayerWithToast(
  userId: string,
  {
    successMessage = 'You are now registered.',
    errorMessage = 'Failed to register. Please try again.',
    onSuccess,
    onError,
  }: {
    successMessage?: string
    errorMessage?: string
    onSuccess?: (row: unknown) => void
    onError?: (err: unknown, vars: unknown) => void
  } = {}
) {
  const base = useCreateMyPlayerMutation(userId)
  const m = useMutationWithToast({
    mutationFn: (payload: Parameters<typeof base.mutateAsync>[0]) =>
      base.mutateAsync(payload),
    successMessage,
    errorMessage,
    onSuccess: (row) => onSuccess?.(row),
    onError: (err, vars) => onError?.(err, vars),
  })
  return { ...m, isPending: m.isPending || base.isPending }
}

export function useUpdateMyPlayerWithToast(
  userId: string,
  {
    successMessage = 'Your changes were saved.',
    errorMessage = 'Failed to save changes. Please try again.',
    onSuccess,
    onError,
  }: {
    successMessage?: string
    errorMessage?: string
    onSuccess?: (row: unknown) => void
    onError?: (err: unknown, vars: unknown) => void
  } = {}
) {
  const base = useUpdateMyPlayerMutation(userId)
  const m = useMutationWithToast({
    mutationFn: (changes: Parameters<typeof base.mutateAsync>[0]) =>
      base.mutateAsync(changes),
    successMessage,
    errorMessage,
    onSuccess: (row) => onSuccess?.(row),
    onError: (err, vars) => onError?.(err, vars),
  })
  return { ...m, isPending: m.isPending || base.isPending }
}

export function useDeleteMyPlayerWithToast(
  userId: string,
  {
    successMessage = 'Your record was deleted.',
    errorMessage = 'Failed to delete your record. Please try again.',
    onSuccess,
    onError,
  }: {
    successMessage?: string
    errorMessage?: string
    onSuccess?: (id: string) => void
    onError?: (err: unknown, id: string) => void
  } = {}
) {
  const base = useDeleteMyPlayerMutation(userId)

  const m = useMutationWithToast<string, unknown, string, { prev?: unknown }>({
    mutationFn: (id: string) => base.mutateAsync(id),
    successMessage,
    errorMessage,
    onSuccess: (deletedId) => onSuccess?.(deletedId),
    onError: (err, id) => onError?.(err, id),
  })

  return {
    ...m,
    isPending: m.isPending || base.isPending,
  }
}
