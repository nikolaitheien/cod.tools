import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'

// ----------------------------------------------
// Types
// ----------------------------------------------
interface Best {
  rerolls: number
  shops: number
  surplus: number
}

interface Mean {
  legendary_medal: number // expected copies per shop
  legendary_lucky_medal: number // expected copies per shop
  legendary_titan_medal: number // expected copies per shop
}

interface RerollPlannerSectionProps {
  coinsPerHour: number
  setCoinsPerHour: (n: number) => void
  best?: Best | null
  dayBudget: number
  evPerShop: number // expected Trial Coins spent per shop
  mean: Mean
}

// ----------------------------------------------
// Utils
// ----------------------------------------------
const fmt = (n: number | undefined | null) =>
  (Number.isFinite(n as number) ? Math.round(n as number) : 0).toLocaleString()

function Stat({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className='rounded-xl border p-3'>
      <div className='flex items-center justify-between text-xs text-muted-foreground'>
        <span>{label}</span>
        {hint ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className='h-3.5 w-3.5' />
              </TooltipTrigger>
              <TooltipContent side='top' className='max-w-xs text-xs'>
                {hint}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : null}
      </div>
      <div className='mt-1 text-2xl font-semibold leading-none'>{value}</div>
    </div>
  )
}

function DropRateItem({
  label,
  img,
  perSlotPct,
}: {
  label: string
  img: string
  perSlotPct: number
}) {
  const pct = Math.max(0, Math.min(100, perSlotPct))
  return (
    <div className='flex items-center gap-3 rounded-xl border p-3 hover:bg-accent/20'>
      <div className='grid h-12 w-12 place-items-center rounded-lg bg-muted/50'>
        <img src={img} alt={label} className='h-8 w-8 object-contain' />
      </div>
      <div className='flex-1'>
        <div className='flex items-baseline justify-between gap-3'>
          <div className='text-sm leading-none'>{label}</div>
          <span className='text-xs text-muted-foreground'>
            {pct.toFixed(2)}%
          </span>
        </div>
        <div className='mt-2'>
          <Progress value={pct} className='h-2' />
        </div>
      </div>
    </div>
  )
}

// ----------------------------------------------
// Main section (no tabs)
// ----------------------------------------------
export function RerollPlannerSection({
  coinsPerHour,
  setCoinsPerHour,
  best,
  dayBudget,
  evPerShop,
  mean,
}: RerollPlannerSectionProps) {
  const defaultCoinsPerHour = 2288
  const surplus = best?.surplus ?? 0
  const shops = best?.shops ?? 1
  const rerolls = best?.rerolls ?? 0

  const perSlotLegendary = (mean.legendary_medal / 6) * 100
  const perSlotLucky = (mean.legendary_lucky_medal / 6) * 100
  const perSlotTitan = (mean.legendary_titan_medal / 6) * 100

  const balancePositive = surplus >= 0

  return (
    <section className='mb-10 grid grid-cols-1 gap-6 md:grid-cols-[2fr_1fr]'>
      {/* Calculator */}
      <Card className='overflow-hidden'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-base'>Reroll calculator</CardTitle>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div className='flex items-end gap-3'>
            <div className='space-y-2'>
              <Label htmlFor='coins-per-hour'>Trial Coins per hour</Label>
              <div className='relative w-48'>
                <Input
                  id='coins-per-hour'
                  inputMode='numeric'
                  value={Number.isFinite(coinsPerHour) ? coinsPerHour : 0}
                  onChange={(e) =>
                    setCoinsPerHour(Math.max(0, Number(e.target.value || 0)))
                  }
                  className='pr-14'
                />
                <span className='pointer-events-none absolute inset-y-0 right-2 grid place-items-center text-xs text-muted-foreground'>
                  coins/hr
                </span>
              </div>
            </div>
            <Button
              variant='outline'
              onClick={() => setCoinsPerHour(defaultCoinsPerHour)}
            >
              Reset
            </Button>
          </div>

          {/* Recommendation banner */}
          <Alert
            className={
              balancePositive ? 'border-green-600/40' : 'border-red-600/40'
            }
          >
            {balancePositive ? (
              <CheckCircle2 className='h-4 w-4' />
            ) : (
              <AlertTriangle className='h-4 w-4' />
            )}
            <AlertDescription className='text-sm'>
              Recommendation:{' '}
              <span className='font-semibold'>{fmt(rerolls)} rerolls</span>.
              Projected 24h balance after purchases & rerolls:{' '}
              <span
                className={`font-medium ${balancePositive ? 'text-green-600' : 'text-red-600'}`}
              >
                {fmt(surplus)} TC
              </span>
              .
            </AlertDescription>
          </Alert>

          <div className='grid grid-cols-2 gap-3 md:grid-cols-3'>
            <Stat label='Total shops' value={fmt(shops)} />
            <Stat label='24h budget' value={`${fmt(dayBudget)} TC`} />
            <Stat
              label='EV per shop'
              value={`${fmt(evPerShop)} TC`}
              hint='Expected Trial Coins spent per shop if you buy the listed legendaries whenever they appear.'
            />
          </div>

          <Separator />

          <div className='rounded-xl border p-3 text-xs text-muted-foreground'>
            Reroll costs: 0, 100, 100, 200, 200, 300, 300, 400, 400, 500, 500
            Trial Coins. "EV per shop" includes the expected spend from buying:
            Legendary Medal (25,000), Legendary Lucky Medal (50,000), and
            Legendary Titan Medal (100,000) on sight.
          </div>
        </CardContent>
      </Card>

      {/* Drop rates */}
      <Card className='overflow-hidden'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-base'>
            Legendary medal drop rates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            Percentages are <span className='font-medium'>per slot</span>. Each
            shop shows 6 slots. “Exp./shop” is the expected number of copies in
            one shop.
          </p>

          <div className='mt-4 flex flex-col gap-3 max-w-xl'>
            <DropRateItem
              label='Legendary Medal'
              img='/cod/legendary-medal.webp'
              perSlotPct={perSlotLegendary}
              expectedPerShop={mean.legendary_medal}
            />
            <DropRateItem
              label='Legendary Lucky Medal'
              img='/cod/legendary-lucky-medal.webp'
              perSlotPct={perSlotLucky}
              expectedPerShop={mean.legendary_lucky_medal}
            />
            <DropRateItem
              label='Legendary Titan Medal'
              img='/cod/legendary-titan-medal.webp'
              perSlotPct={perSlotTitan}
              expectedPerShop={mean.legendary_titan_medal}
            />
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
