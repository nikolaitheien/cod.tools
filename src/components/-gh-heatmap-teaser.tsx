import type { TroopType } from '@/types/troop-types.d.ts'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useState } from 'react'

type Item = {
  date: `${number}-${'01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12'}`
  troop: TroopType
  stat: 'DEF' | 'ATK' | 'HP'
}

const ITEMS: [Item, Item, Item] = [
  { date: '2025-07', troop: 'Infantry', stat: 'DEF' },
  { date: '2025-04', troop: 'Cavalry', stat: 'HP' },
  { date: '2024-12', troop: 'Marksman', stat: 'ATK' },
]

const monthFmt = (date: Item['date']) => {
  const [y, m] = date.split('-').map(Number)
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]
  return `${names[m - 1]} ${y}`
}

export function HeatmapTeaserSection() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section className='w-full'>
      <div
        className='relative overflow-hidden rounded-3xl aspect-[2/1] bg-black/5'
        onMouseLeave={() => setHovered(null)}
      >
        <div className='flex h-full w-full'>
          {ITEMS.map((item, i) => {
            const isActive = hovered === i
            const isDimmed = hovered !== null && hovered !== i
            const grow = hovered === null ? 1 : isActive ? 1.8 : 1

            return (
              <motion.div
                key={item.date}
                className='relative h-full min-w-0 overflow-hidden [contain:paint]'
                initial={false}
                animate={{ flexGrow: grow }}
                transition={{ type: 'tween', ease: 'easeOut', duration: 0.35 }}
                style={{ flexBasis: 0, willChange: 'flex-grow' }}
                onMouseEnter={() => setHovered(i)}
              >
                <Link
                  to='/gh-heatmap/$date'
                  params={{ date: item.date }}
                  className='relative block h-full w-full focus:outline-none'
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  aria-label={`${item.troop} — ${monthFmt(item.date)} heatmap`}
                >
                  <img
                    src={`/gh-data/${item.date}-banner.jpg`}
                    alt=''
                    loading='lazy'
                    className={[
                      'absolute inset-0 h-full w-full object-cover',
                      'transform-gpu will-change-transform',
                      isActive ? 'saturate-100' : 'saturate-[.35]',
                      isActive ? 'scale-[1.03]' : 'scale-100',
                      'transition-transform duration-300',
                    ].join(' ')}
                  />

                  <div
                    className={[
                      'absolute inset-0 transition-opacity duration-300',
                      isDimmed ? 'opacity-100' : 'opacity-0',
                    ].join(' ')}
                  >
                    <div className='absolute inset-0 bg-black/35' />
                  </div>

                  <div
                    className={[
                      'pointer-events-none absolute inset-0 transition-opacity duration-300',
                      i === 0
                        ? 'bg-gradient-to-r from-black/30 to-transparent'
                        : i === 2
                          ? 'bg-gradient-to-l from-black/30 to-transparent'
                          : 'bg-gradient-to-t from-black/10 via-transparent to-transparent',
                      isActive ? 'opacity-0' : 'opacity-100',
                    ].join(' ')}
                  />

                  <motion.div
                    className='pointer-events-none absolute left-1/2 top-3 sm:top-4 -translate-x-1/2 text-center'
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : -8,
                    }}
                    transition={{
                      type: 'tween',
                      ease: 'easeOut',
                      duration: 0.25,
                    }}
                  >
                    <div className='px-2 py-1'>
                      <div className='text-white text-xl font-semibold leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'>
                        {item.troop} ({item.stat})
                      </div>
                      <div className='text-white text-xl font-semibold leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'></div>
                      <div className='text-white/95 text-base leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'>
                        {monthFmt(item.date)}
                      </div>
                    </div>
                  </motion.div>

                  <span
                    aria-hidden
                    className={[
                      'pointer-events-none absolute inset-0 ring-2 ring-offset-2 ring-offset-background',
                      isActive ? 'ring-white/60' : 'ring-transparent',
                    ].join(' ')}
                  />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
