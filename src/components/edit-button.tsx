import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SquarePenIcon } from 'lucide-react'
import * as React from 'react'

type TriggerButtonProps = React.ComponentProps<typeof Button>

type EditButtonProps = Omit<TriggerButtonProps, 'onClick'> & {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  format?: 'icon' | 'full'
  label?: string
}

export function EditButton({
  onClick,
  children,
  className,
  variant = 'ghost',
  size = 'icon',
  disabled,
  format = 'icon',
  label = 'Edit',
  ...rest
}: EditButtonProps) {
  const stop = (e: React.MouseEvent) => e.stopPropagation()

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onClick?.(e) // <-- guard
  }

  const triggerContent =
    format === 'full'
      ? (children ?? (
          <>
            <SquarePenIcon className='h-4 w-4 mr-2' />
            {label}
          </>
        ))
      : (children ?? <SquarePenIcon className='h-4 w-4' />)

  const resolvedSize =
    format === 'full' ? (size === 'icon' ? 'sm' : size) : size

  return (
    <div onClick={stop}>
      <Button
        aria-label='Edit'
        variant={variant}
        size={resolvedSize}
        className={cn(className)}
        disabled={disabled}
        onClick={handleClick}
        {...rest}
      >
        {triggerContent}
      </Button>
    </div>
  )
}
