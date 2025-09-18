import { createFeedback, type FeedbackRow } from '@/database/feedbacks'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export function useCreateFeedbackMutation() {
  return useMutation({
    mutationFn: createFeedback,
    onSuccess: (_row: FeedbackRow) => {
      toast.success('Thanks for your feedback!')
    },
    onError: (err: unknown) => {
      // Optional: surface supabase error message if present
      const message =
        (err as any)?.message ?? 'Failed to submit feedback. Please try again.'
      toast.error(message)
    },
  })
}
