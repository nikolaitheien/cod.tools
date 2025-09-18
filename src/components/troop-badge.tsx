import { Badge } from '@/components/ui/badge'

type Troop = 'archer' | 'mage' | 'infantry' | 'cavalry'

const ORDER: Troop[] = ['archer', 'mage', 'infantry', 'cavalry']

const LABEL: Record<Troop, string> = {
  archer: 'Archer',
  mage: 'Mage',
  infantry: 'Infantry',
  cavalry: 'Cavalry',
}

const COLOR: Record<Troop, string> = {
  mage: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
  archer:
    'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-300',
  cavalry: 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300',
  infantry:
    'bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300',
}

export function TroopBadges({
  troops,
}: {
  troops: Troop[] | null | undefined
}) {
  const set = new Set<Troop>((troops ?? []) as Troop[])
  const items = ORDER.filter((t) => set.has(t))
  if (items.length === 0) return <span className='text-sm'>—</span>

  return (
    <div className='flex flex-wrap gap-1.5'>
      {items.map((t) => (
        <Badge
          key={t}
          variant='secondary'
          className={`px-2 py-0.5 rounded-full ${COLOR[t]}`}
        >
          {LABEL[t]}
        </Badge>
      ))}
    </div>
  )
}
