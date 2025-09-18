// routes/recruitment/kingdoms/-dialog.tsx
import type { AllianceCard as KingdomCard } from '@/api/alliances'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { ClipboardIcon, Info } from 'lucide-react'
import { useMemo } from 'react'
import { parseContacts } from './-utils/contacts'
import { formatPower, sanitizePreview } from './-utils/format'

export function AllianceDialog({
  open,
  onOpenChange,
  alliance,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  alliance: KingdomCard | null
}) {
  const contacts = useMemo(
    () => (alliance ? parseContacts(alliance) : []),
    [alliance]
  )
  if (!alliance) return null

  const desc = alliance.description_md ?? ''
  const descPreview = sanitizePreview(desc)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        // IMPORTANT: override your wrapper's `sm:max-w-lg` and `w-full`
        className={cn(
          'p-0 overflow-hidden max-w-none', // remove padding, remove max-width cap
          'w-[min(96vw,1200px)] sm:w-[min(96vw,1200px)]', // explicit width on desktop too
          'sm:max-w-[1200px] md:max-w-[1200px] lg:max-w-[1200px] xl:max-w-[1200px]',
          'grid grid-rows-[auto_minmax(0,1fr)]', // fixed header + scrollable body
          'max-h-[92dvh]' // allow body to scroll
        )}
        showCloseButton
      >
        {/* Fixed header only */}
        <div className='px-6 pt-5 pb-4 border-b'>
          <DialogHeader className='space-y-1'>
            <DialogTitle className='text-xl sm:text-2xl leading-tight'>
              {alliance.alliance}
            </DialogTitle>
            <DialogDescription className='text-sm'>
              Kingdom #{alliance.kingdom}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* One scrollable area for everything else */}
        <ScrollArea className='min-h-0'>
          <div className='p-6'>
            {/* Responsive layout: main left + officers right on desktop; stacked on mobile */}
            <div className='grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_360px] gap-6'>
              {/* Main section */}
              <section className='min-w-0'>
                <div className='text-sm text-foreground/80'>
                  <dl className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                    <Meta itemKey='Power' value={formatPower(alliance.power)} />
                    {alliance.power_requirement != null ? (
                      <Meta
                        itemKey='Requirement'
                        value={formatPower(alliance.power_requirement)}
                      />
                    ) : (
                      <Meta itemKey='Requirement' value='None' muted />
                    )}
                    {Array.isArray(alliance.troop_types) &&
                    alliance.troop_types.length > 0 ? (
                      <Meta
                        itemKey='Troops'
                        value={alliance.troop_types.join(', ')}
                      />
                    ) : (
                      <Meta itemKey='Troops' value='Not specified' muted />
                    )}
                  </dl>
                </div>

                <Separator className='my-6' />

                {/* Description (swap for your Markdown renderer if available) */}
                <div className='prose prose-sm dark:prose-invert max-w-none'>
                  {descPreview ? (
                    <p className='leading-7 whitespace-pre-wrap'>
                      {descPreview}
                    </p>
                  ) : (
                    <p className='italic text-muted-foreground'>
                      No description provided.
                    </p>
                  )}
                </div>
              </section>

              {/* Recruitment Officers — right on desktop, bottom on mobile */}
              <aside className='min-w-0 md:border-l md:pl-6'>
                <h3 className='text-sm font-semibold tracking-wide uppercase text-muted-foreground mb-3'>
                  Recruitment Officers
                </h3>

                {contacts.length === 0 ? (
                  <div className='text-sm text-muted-foreground flex items-center gap-2'>
                    <Info className='h-4 w-4' />
                    No contacts provided.
                  </div>
                ) : (
                  <ul className='space-y-3'>
                    {contacts.map((c, idx) => (
                      <li key={`${c.type}:${c.handle}:${idx}`}>
                        <div className='rounded-md border bg-card p-3 flex items-start justify-between gap-3'>
                          <div className='min-w-0'>
                            <div className='text-sm font-medium'>{c.label}</div>
                            <div className='text-sm text-foreground/80 break-all'>
                              {c.handle}
                            </div>
                          </div>
                          <div className='shrink-0'>
                            <SubtleButton onClick={(e) => copy(e, c.handle)}>
                              <ClipboardIcon className='h-3.5 w-3.5 mr-1' />
                              Copy
                            </SubtleButton>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </aside>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

/* ---- subcomponents ---- */

function Meta({
  itemKey,
  value,
  muted = false,
}: {
  itemKey: string
  value: string
  muted?: boolean
}) {
  return (
    <div>
      <dt className='text-xs uppercase tracking-wide text-muted-foreground'>
        {itemKey}
      </dt>
      <dd className={cn('mt-1 text-base', muted && 'text-muted-foreground')}>
        {value}
      </dd>
    </div>
  )
}

/** Compact, neutral button for inline actions (copy, etc.) */
function SubtleButton({
  className,
  onClick,
  children,
}: {
  className?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  children: React.ReactNode
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-1.5 text-xs',
        'border-border bg-muted hover:bg-muted/80 text-foreground/80',
        'transition-colors'
      )}
    >
      {children}
    </button>
  )
}

function copy(e: React.MouseEvent, text: string) {
  e.stopPropagation()
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
}
