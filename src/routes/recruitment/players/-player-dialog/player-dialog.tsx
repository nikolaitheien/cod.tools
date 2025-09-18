import { DeleteButton } from '@/components/delete-button'
import { EditButton } from '@/components/edit-button'
import { TroopBadges } from '@/components/troop-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { useDeleteMyPlayerWithToast } from '@/hooks/use-mutation'
import { PlayerRegisterForm } from '@/routes/recruitment/players/-player-form/form'
import { addLanguageFlag } from '@/routes/recruitment/players/-shared/add-language-flag'
import { formatBool } from '@/routes/recruitment/players/-shared/format-bool'
import { formatNumber } from '@/routes/recruitment/players/-shared/format-number'
import { formatRegion } from '@/routes/recruitment/players/-shared/format-region'
import { formatSeason } from '@/routes/recruitment/players/-shared/format-season'
import { toFormValues } from '@/routes/recruitment/players/-shared/mappers'
import type { PlayerRow } from '@/routes/recruitment/players/-shared/types'
import type { User } from '@supabase/supabase-js'
import { CheckIcon, CopyIcon, UserIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  player: PlayerRow | null
  user: User | null | undefined
}

export function PlayerDialog({ open, onOpenChange, player, user }: Props) {
  const [copied, setCopied] = useState(false)

  const isOwn = useMemo(
    () => Boolean(player && user && player.user_id === user.id),
    [player, user]
  )

  const userId = user?.id ?? ''
  const del = useDeleteMyPlayerWithToast(userId, {
    onSuccess: () => onOpenChange(false),
  })

  const initial = useMemo(
    () => (player ? toFormValues(player) : undefined),
    [player]
  )

  if (!player) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-[min(92vw,67.2rem)] h-[60vh] sm:h-[65vh] min-h-0 overflow-hidden p-0 flex flex-col'>
        {/* Banner */}
        <div className='relative h-18 sm:h-26 w-full bg-background overflow-hidden'>
          <div className='absolute -top-10 left-1/4 h-44 sm:h-56 w-[36rem] rounded-full bg-primary opacity-40 blur-[160px] will-change-transform' />
        </div>
        <DialogHeader className='px-6 pt-0'>
          <DialogTitle className='sr-only'>Player details</DialogTitle>
          <DialogDescription className='sr-only'>
            Player details and actions
          </DialogDescription>

          {/* Name plate */}
          <div className='-mt-8 sm:-mt-10 px-0 relative z-10'>
            <div className='ml-4 sm:ml-6 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-2xl border bg-background shadow-sm px-4 py-3 sm:px-5 sm:py-4'>
              <div className='inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary'>
                <UserIcon className='h-4 w-4' />
              </div>
              <h2 className='min-w-0 truncate text-lg sm:text-xl font-semibold'>
                {player.name}
              </h2>
              <Button
                type='button'
                size='icon'
                variant='ghost'
                className='h-8 w-8 shrink-0'
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(player.name)
                    setCopied(true)
                    toast.success('Name copied')
                    setTimeout(() => setCopied(false), 1500)
                  } catch {}
                }}
                aria-label='Copy username'
                title='Copy username'
              >
                {copied ? (
                  <CheckIcon className='h-4 w-4' aria-hidden='true' />
                ) : (
                  <CopyIcon className='h-4 w-4' aria-hidden='true' />
                )}
              </Button>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className='flex-1 min-h-0'>
          <div className='px-7 sm:px-8 py-7 sm:py-8 space-y-8'>
            {/* 1) Account */}
            <section aria-labelledby='account-title' className='space-y-3'>
              <SectionHeader id='account-title'>Account</SectionHeader>
              <div className='grid gap-3 sm:grid-cols-3'>
                <InfoItem label='Account ID' value={player.account_id} />
                <InfoItem label='Season' value={formatSeason(player.season)} />
                <InfoItem label='Kingdom' value={player.kingdom} />
              </div>
            </section>

            {/* 2) Player */}
            <section aria-labelledby='player-title' className='space-y-3'>
              <SectionHeader id='player-title'>Player</SectionHeader>
              <div className='grid gap-3 sm:grid-cols-2'>
                <InfoItem label='Region' value={formatRegion(player.region)} />
                <InfoItem
                  label='Languages'
                  value={addLanguageFlag(player.languages)}
                />
              </div>
            </section>

            {/* 3) Statistics */}
            <section aria-labelledby='stats-title' className='space-y-3'>
              <SectionHeader id='stats-title'>Statistics</SectionHeader>

              <div className='grid grid-cols-[max-content_auto] sm:grid-cols-[max-content_1px_auto] gap-x-3 sm:gap-x-4 gap-y-2 items-center'>
                <MetricRow term='Power' value={player.power} />
                <MetricRow term='Killed' value={player.killed} />
                <MetricRow term='Dead' value={player.dead} />
                <MetricRow term='Healed' value={player.healed} />
              </div>
            </section>

            {/* 4) Build */}
            <section aria-labelledby='build-title' className='space-y-3'>
              <SectionHeader id='build-title'>Build</SectionHeader>
              <div className='grid grid-cols-[max-content_auto] sm:grid-cols-[max-content_1px_auto] gap-x-3 sm:gap-x-4 gap-y-2 items-start'>
                <span className='text-[11px] uppercase tracking-wider text-muted-foreground self-center'>
                  Troop Types
                </span>
                <Separator
                  orientation='vertical'
                  className='hidden sm:block h-8 self-center'
                />
                <div className='flex flex-wrap items-center gap-2'>
                  <TroopBadges troops={player.troop_types} />
                </div>
                <span className='text-[11px] uppercase tracking-wider text-muted-foreground self-center'>
                  Rally lead?
                </span>
                <Separator
                  orientation='vertical'
                  className='hidden sm:block h-8 self-center'
                />
                <Badge variant={player.is_rally_lead ? 'default' : 'secondary'}>
                  {formatBool(player.is_rally_lead)}
                </Badge>
              </div>
            </section>

            {/* 5) Description */}
            {player.description ? (
              <section aria-labelledby='desc-title' className='space-y-2'>
                <SectionHeader id='desc-title'>Description</SectionHeader>
                <InfoItem label='' value={player.description} />
              </section>
            ) : null}
          </div>
        </ScrollArea>

        {/* Footer actions (own row only) */}
        {isOwn ? (
          <DialogFooter className='px-6 pb-6 pt-4 gap-2 sm:gap-3 border-t'>
            <PlayerRegisterForm
              mode='edit'
              userId={userId}
              initialValues={initial}
              trigger={
                <EditButton
                  format='full'
                  onClick={() => {
                    onOpenChange(false)
                  }}
                />
              }
            />

            <DeleteButton
              format='full'
              description='This action cannot be undone. This will permanently delete your record.'
              onConfirm={() => del.mutate(player.id)}
              disabled={del.isPending}
            />
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

/* --- Subcomponents --- */

function SectionHeader({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) {
  return (
    <div className='flex items-center gap-3'>
      <h3
        id={id}
        className='text-sm font-medium text-muted-foreground whitespace-nowrap'
      >
        {children}
      </h3>
      <Separator className='flex-1 h-px' aria-hidden='true' />
    </div>
  )
}

function InfoItem({
  label,
  value,
}: {
  label?: string
  value: React.ReactNode
}) {
  return (
    <div className='rounded-md bg-accent/30 hover:bg-accent/40 p-3'>
      {label ? (
        <div className='text-[10px] uppercase tracking-wider text-muted-foreground mb-1'>
          {label}
        </div>
      ) : (
        <></>
      )}

      <div className='text-sm text-foreground/90'>{value ?? '—'}</div>
    </div>
  )
}

function MetricRow({ term, value }: { term: string; value: number }) {
  return (
    <div className='contents'>
      <span className='text-[11px] uppercase tracking-wider text-muted-foreground'>
        {term}
      </span>
      <Separator orientation='vertical' className='hidden sm:block h-5' />
      <span className='text-sm font-medium tabular-nums text-foreground/90 hover:text-foreground'>
        {formatNumber(value)}
      </span>
    </div>
  )
}
