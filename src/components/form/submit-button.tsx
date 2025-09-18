import { useFormContext } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useStore } from '@tanstack/react-form'
import React from 'react'

type SubmitButtonProps = {
  disabled?: boolean
  children: React.ReactNode
}

export const SubmitButton = ({ disabled, children }: SubmitButtonProps) => {
  const form = useFormContext()
  const [isSubmitting, canSubmit, isDirty] = useStore(form.store, (s) => [
    s.isSubmitting,
    s.canSubmit,
    s.isDirty,
  ])

  const isDisabled = disabled || isSubmitting || !canSubmit || !isDirty

  return (
    <div className='flex items-center gap-2'>
      <Button type='submit' disabled={isDisabled}>
        {children}
      </Button>
      {isDirty ? (
        <span className='text-xs text-muted-foreground'>Unsaved changes</span>
      ) : null}
    </div>
  )
}
