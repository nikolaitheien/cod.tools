import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { useFieldContext } from '@/lib/form-context'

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

export function TroopBadgesPickerField({
  label = 'Troop Types',
}: {
  label?: string
}) {
  const field = useFieldContext<Troop[]>()
  const current = (field.state.value ?? []) as Troop[]
  const set = new Set<Troop>(current)

  function toggle(t: Troop) {
    const next = new Set(set)
    if (next.has(t)) next.delete(t)
    else next.add(t)
    field.handleChange(Array.from(next))
  }

  return (
    <div className='grid gap-2'>
      <Label>{label}</Label>
      <div className='flex flex-wrap gap-1.5'>
        {ORDER.map((t) => {
          const active = set.has(t)
          return (
            <Badge
              key={t}
              role='button'
              tabIndex={0}
              onClick={() => toggle(t)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggle(t)
                }
              }}
              variant='secondary'
              className={`px-2 py-0.5 rounded-full cursor-pointer ring-1 ring-transparent hover:ring-foreground/10 ${COLOR[t]} ${
                active ? 'opacity-100' : 'opacity-50'
              }`}
              aria-pressed={active}
              aria-label={LABEL[t]}
              title={LABEL[t]}
            >
              {LABEL[t]}
            </Badge>
          )
        })}
      </div>
      {field.state.meta.errors[0] && (
        <p className='text-sm text-destructive'>
          {String(field.state.meta.errors[0])}
        </p>
      )}
    </div>
  )
}
