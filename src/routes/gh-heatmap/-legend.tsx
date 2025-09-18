import { cn } from '@/lib/utils'
import { PALETTE } from './-colors'

export function Legend() {
  const segments = PALETTE.length
  const labels = Array.from({ length: segments }, (_, i) =>
    i === segments - 1 ? '50M+' : `${i * 5}M`
  )

  return (
    <div className='w-full select-none'>
      <div className='flex items-start justify-start mb-1'>
        <span className='text-sm text-muted-foreground'>Legend</span>
      </div>

      <div
        className='grid h-5 w-full overflow-hidden rounded-md ring-1 ring-black/10'
        style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}
      >
        {PALETTE.map((c, i) => (
          <div
            key={i}
            style={{ backgroundColor: c }}
            className={cn('h-full', i === 0 ? '' : 'border-l border-black/30')}
          />
        ))}
      </div>

      <div
        className='grid mt-1 w-full'
        style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}
      >
        {labels.map((label, i) => (
          <div
            key={i}
            className='flex items-center justify-center text-[10px] sm:text-xs text-muted-foreground tabular-nums'
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
