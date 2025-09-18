import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { PALETTE } from './-colors'
import type { HeatmapGroup } from './-types'
import { normalizeTag } from './-utils'

type Props = { g: HeatmapGroup; q?: string }

export function Cell({ g, q = '' }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  const serverNumbers = useMemo(
    () => g.servers.map((s) => s.number).sort((a, b) => a - b),
    [g.servers]
  )
  const [minS, maxS] = [serverNumbers[0] ?? 0, serverNumbers.at(-1) ?? 0]

  const trimmed = q.trim()
  const serverId = trimmed ? Number(trimmed) : NaN
  const allianceNeedle = normalizeTag(trimmed)
  const qActive = trimmed.length > 0

  const matchSet = useMemo(() => {
    const m = new Set<number>()
    if (Number.isFinite(serverId)) {
      for (const s of g.servers) if (s.number === serverId) m.add(s.number)
    } else if (allianceNeedle) {
      for (const s of g.servers) {
        const tag = normalizeTag(s.alliance)
        if (tag && tag.includes(allianceNeedle)) m.add(s.number)
      }
    }
    return m
  }, [g.servers, serverId, allianceNeedle])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.button
          layout
          initial={false}
          whileHover={{ y: -4, rotate: -2 }}
          whileTap={{ scale: 0.995, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 520,
            damping: 24,
            mass: 0.25,
          }}
          className={cn(
            'relative w-full aspect-square rounded-2xl shadow-sm overflow-hidden',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            'transition-opacity duration-150'
          )}
          style={{
            backgroundColor:
              PALETTE[
                Math.min(Math.floor(g.rank10 / 5_000_000), PALETTE.length - 1)
              ],
          }}
          aria-label={`Group ${g.group}, servers ${minS}–${maxS}, rank10 ${g.rank10.toLocaleString()}`}
        >
          <div className='absolute inset-0 bg-gradient-to-br from-black/0 via-black/0 to-black/10' />
          <div className='absolute inset-0 flex items-center justify-center'>
            <div className='text-center text-slate-900'>
              <div className='text-base sm:text-lg md:text-xl font-semibold'>
                {minS}–{maxS}
              </div>
              <div className='text-[11px] sm:text-xs'>
                {Math.abs(g.rank10) >= 1_000_000
                  ? `${(g.rank10 / 1_000_000).toFixed(1)}m`
                  : g.rank10.toLocaleString()}
              </div>
            </div>
          </div>
        </motion.button>
      </DialogTrigger>

      <DialogContent className='max-w-lg p-0 overflow-hidden'>
        <div className='relative px-6 pt-5 pb-4 bg-gradient-to-br from-primary/10 via-transparent to-primary/10'>
          <DialogHeader className='space-y-1'>
            <DialogTitle className='text-xl font-semibold'>
              Group {g.group}: Servers {minS}-{maxS}
            </DialogTitle>
            <DialogDescription className='text-sm'>
              Alliances in this server group.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className='px-6 py-4 grid grid-cols-[auto_1px_1fr] gap-x-3 gap-y-2 items-center mx-auto'>
          <span className='text-[11px] uppercase tracking-wider text-muted-foreground'>
            Rank 1
          </span>
          <div className='hidden sm:block h-5 w-px bg-border' />
          <span className='text-sm font-medium tabular-nums text-foreground/90'>
            {g.rank1.toLocaleString()}
          </span>

          <span className='text-[11px] uppercase tracking-wider text-muted-foreground'>
            Rank 10
          </span>
          <div className='hidden sm:block h-5 w-px bg-border' />
          <span className='text-sm font-medium tabular-nums text-foreground/90'>
            {g.rank10.toLocaleString()}
          </span>
        </div>

        <Separator />

        <ul className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-4'>
          {g.servers
            .slice()
            .sort((a, b) => a.number - b.number)
            .map(({ number, alliance }) => {
              const isMatch = matchSet.has(number)
              return (
                <li key={number}>
                  <div
                    className={cn(
                      'rounded-lg border bg-accent/50',
                      'px-2.5 py-2 min-h-[3.25rem] flex flex-col items-center justify-center gap-0.5 text-center',
                      'transition-all duration-150',
                      isOpen && qActive && !isMatch && 'opacity-50',
                      isOpen &&
                        qActive &&
                        isMatch && [
                          'bg-primary/10',
                          'ring-2 ring-primary/40',
                          'shadow-sm',
                          'opacity-100',
                        ]
                    )}
                  >
                    <span
                      className={cn(
                        'text-[11px] uppercase tracking-wide leading-tight break-words',
                        'text-muted-foreground'
                      )}
                    >
                      {number}
                    </span>
                    {alliance ? (
                      <span className='text-sm font-semibold tabular-nums leading-none'>
                        {alliance}
                      </span>
                    ) : (
                      <span className='text-sm text-muted-foreground'>—</span>
                    )}
                  </div>
                </li>
              )
            })}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
