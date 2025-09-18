import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Trash2Icon } from 'lucide-react'
import * as React from 'react'

type TriggerButtonProps = React.ComponentProps<typeof Button>

type DeleteButtonProps = Omit<TriggerButtonProps, 'onClick'> & {
  onConfirm: () => Promise<void> | void
  title?: string
  description: string
  format?: 'icon' | 'full'
  label?: string
}

export function DeleteButton({
  onConfirm,
  title = 'Are you absolutely sure?',
  description,
  children,
  className,
  variant = 'ghost',
  size = 'icon',
  disabled,
  format = 'icon',
  label = 'Delete',
  ...rest
}: DeleteButtonProps) {
  const [open, setOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)

  const stop = (e: React.MouseEvent) => e.stopPropagation()

  const handleConfirm = async () => {
    try {
      setSubmitting(true)
      await onConfirm()
      setOpen(false)
    } finally {
      setSubmitting(false)
    }
  }

  const triggerContent =
    format === 'full'
      ? // If caller passed children, prefer them; otherwise show default icon+label
        (children ?? (
          <>
            <Trash2Icon className='h-4 w-4 mr-2' />
            {submitting ? 'Deleting…' : label}
          </>
        ))
      : // icon-only (children override still allowed)
        (children ?? <Trash2Icon className='h-4 w-4' />)

  // When format='full', a non-icon button size is more appropriate
  const resolvedSize =
    format === 'full' ? (size === 'icon' ? 'sm' : size) : size

  return (
    <div onClick={stop}>
      <AlertDialog open={open} onOpenChange={(v) => !submitting && setOpen(v)}>
        <AlertDialogTrigger asChild>
          <Button
            aria-label='Delete'
            variant={variant}
            size={resolvedSize}
            className={cn(
              'text-destructive hover:text-??? dark:hover:text-???',
              className
            )}
            disabled={disabled}
            {...rest}
          >
            {triggerContent}
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent onClick={stop}>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={submitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm} disabled={submitting}>
              {submitting ? 'Deleting…' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
