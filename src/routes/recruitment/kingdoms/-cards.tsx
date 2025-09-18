import type { AllianceCard as KingdomCard } from '@/api/alliances'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { RecruitmentCard } from './-card'
import { AllianceDialog } from './-dialog'

export function KingdomCards({ data }: { data: KingdomCard[] }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<KingdomCard | null>(null)

  const items = useMemo(() => (Array.isArray(data) ? data : []), [data])

  return (
    <div className='w-full'>
      {items.length === 0 ? (
        <div className='h-24 rounded-md border grid place-items-center text-sm text-muted-foreground'>
          No results.
        </div>
      ) : (
        <div
          className='mx-auto'
          style={{
            ['--gap' as any]: 'clamp(0.75rem, 1.5vw, 1rem)',
            ['--card-min' as any]: '360px',
            ['--card-ideal' as any]:
              'calc((min(100%, 1200px) - (2 * var(--gap))) / 3)',
            ['--card-max' as any]: '560px',
            ['--card' as any]:
              'clamp(var(--card-min), var(--card-ideal), var(--card-max))',
            maxWidth: '1400px',
          }}
        >
          <div
            className='grid'
            style={{
              gap: 'var(--gap)',
              gridTemplateColumns:
                'repeat(auto-fill, minmax(var(--card), 1fr))',
              alignItems: 'stretch',
            }}
          >
            {items.map((k) => (
              <motion.div
                key={k.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.995 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              >
                <RecruitmentCard
                  alliance={k}
                  onOpen={() => {
                    setSelected(k)
                    setOpen(true)
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AllianceDialog open={open} onOpenChange={setOpen} alliance={selected} />
    </div>
  )
}
