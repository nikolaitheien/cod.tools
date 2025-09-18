import type { AllianceCard as KingdomCard } from '@/api/alliances'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'
import { computeAccent, hexToRgba } from './-utils/colors'
import {
  formatPower,
  sanitizePreview,
  trimListWithOverflow,
} from './-utils/format'

export function RecruitmentCard({
  alliance,
  onOpen,
}: {
  alliance: KingdomCard
  onOpen: () => void
}) {
  const accent = computeAccent(alliance)
  const desc = sanitizePreview(alliance.description_md ?? '')
  const troopTypes = Array.isArray(alliance.troop_types)
    ? alliance.troop_types
    : []
  const { visible: troopVisible, overflow: troopOverflow } =
    trimListWithOverflow(troopTypes, 2)

  return (
    <Card
      onClick={onOpen}
      role='button'
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      className={cn(
        'relative overflow-hidden cursor-pointer rounded-2xl h-full flex flex-col',
        'border bg-card hover:shadow-md transition-shadow',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50'
      )}
      style={{
        borderColor: hexToRgba(accent.border, 0.35),
        aspectRatio: '2 / 1',
      }}
    >
      <CardContent className='px-6 py-5 flex flex-col h-full'>
        {/* Title */}
        <div className='flex items-baseline justify-center gap-2 text-center'>
          <span className='text-xs text-muted-foreground shrink-0'>
            #{alliance.kingdom}
          </span>
          <h3
            title={alliance.alliance}
            className='truncate font-semibold tracking-tight'
            style={{ fontSize: '1.5rem', lineHeight: 1.2 }}
          >
            {alliance.alliance}
          </h3>
        </div>

        {/* Meta (plain text, no badges) */}
        <div className='mt-3 text-sm text-foreground/80 text-center'>
          <span className='font-medium'>Power</span>{' '}
          {formatPower(alliance.power)}
          {alliance.power_requirement != null ? (
            <>
              <span className='mx-2 text-muted-foreground'>•</span>
              <span className='font-medium'>Req</span>{' '}
              {formatPower(alliance.power_requirement)}
            </>
          ) : null}
          {troopVisible.length > 0 ? (
            <>
              <span className='mx-2 text-muted-foreground'>•</span>
              <span className='font-medium'>Troops</span>{' '}
              <span className='text-foreground/80'>
                {troopVisible.join(', ')}
                {troopOverflow > 0 ? ` +${troopOverflow}` : ''}
              </span>
            </>
          ) : null}
        </div>

        {/* Description teaser */}
        <div className='mt-4 relative grow'>
          {desc ? (
            <>
              <p className='text-sm text-muted-foreground leading-6 line-clamp-3 pr-4 hyphens-auto text-justify'>
                {desc}
              </p>
              <div className='pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-card to-transparent' />
            </>
          ) : (
            <p className='text-sm text-muted-foreground/70 italic text-center'>
              No description provided.
            </p>
          )}
        </div>

        {/* CTA row */}
        <div className='mt-4 flex items-center justify-center'>
          <span className='text-sm font-medium'>View details</span>
          <ChevronRight className='ml-1 h-4 w-4 opacity-70 group-hover:translate-x-0.5 transition-transform' />
        </div>
      </CardContent>
    </Card>
  )
}
