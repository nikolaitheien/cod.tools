import type { Database } from '@/database/types'
import { supabase } from '@/lib/supabase'

export type FeedbackRow = Database['public']['Tables']['feedbacks']['Row']
export type InsertFeedback = Database['public']['Tables']['feedbacks']['Insert']

export async function createFeedback(values: {
  title: string
  message: string
  category: 'bug' | 'suggestion' | 'question' | 'other'
}): Promise<FeedbackRow> {
  const { data: userRes } = await supabase.auth.getUser()
  const userId = userRes?.user?.id ?? null

  const payload: InsertFeedback = {
    user_id: userId,
    title: values.title,
    message: values.message,
    category: values.category,
    status: 'open',
  }

  const { data, error } = await supabase
    .from('feedbacks')
    .insert(payload)
    .select('*')
    .single()

  if (error) throw error
  return data
}
