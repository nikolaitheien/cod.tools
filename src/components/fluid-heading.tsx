import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import React from 'react'

export type FluidHeadingProps = {
  title: string
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  backTo?: string
  backLabel?: string
  BackIcon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

export default function FluidHeading({
  title,
  Icon,
  backTo,
  backLabel = 'Back',
  BackIcon = ArrowLeft,
}: FluidHeadingProps) {
  return (
    <header className='w-full flex items-center justify-between mb-6'>
      <div className='flex items-center gap-4 text-2xl sm:text-3xl md:text-4xl'>
        <Icon
          aria-hidden='true'
          focusable={false}
          className='inline-block h-[1em] w-[1em] flex-shrink-0'
        />
        <h1 className='scroll-m-20 font-semibold tracking-tight text-foreground'>
          {title}
        </h1>
      </div>

      {backTo ? (
        <div className='flex items-center'>
          <Button asChild variant='ghost' size='sm'>
            <Link to={backTo} aria-label={backLabel}>
              <BackIcon className='h-4 w-4' />
              {backLabel}
            </Link>
          </Button>
        </div>
      ) : null}
    </header>
  )
}
