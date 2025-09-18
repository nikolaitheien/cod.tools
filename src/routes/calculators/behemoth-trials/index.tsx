import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { RerollPlannerSection } from './-lol'
import {
  expectedSpendPerWindow,
  meanCountsPerWindow,
  totalRerollCost,
} from './-shop-math'
import data from './data.json'

export const Route = createFileRoute('/calculators/behemoth-trials/')({
  component: RouteComponent,
})

type Row = {
  rerolls: number
  shops: number
  rerollCost: number
  expectedPurchases: number
  totalValue: number
  surplus: number
}

function RouteComponent() {
  const [coinsPerHour, setCoinsPerHour] = useState<number>(2288)

  const mean = meanCountsPerWindow(data.slotCountDistribution)
  const evPerShop = expectedSpendPerWindow(mean)
  const dayBudget = coinsPerHour * 24

  const rows: Row[] = []
  for (let r = 0; r <= 11; r++) {
    const shops = 1 + r
    const rerollCost = totalRerollCost(r)
    const expectedPurchases = shops * evPerShop
    const totalValue = rerollCost + expectedPurchases
    const surplus = dayBudget - totalValue
    rows.push({
      rerolls: r,
      shops,
      rerollCost,
      expectedPurchases,
      totalValue,
      surplus,
    })
  }

  let best = rows[0]
  for (let i = 1; i < rows.length; i++) {
    if (rows[i].surplus >= 0) best = rows[i]
  }

  return (
    <TooltipProvider>
      <div className='mx-auto max-w-5xl px-4 w-full'>
        <header className='mb-8'>
          <h1 className='scroll-m-20 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground'>
            Behemoth Trials Shop
          </h1>
          <p className='mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 text-justify'>
            This guide explains how many times you should reroll the{' '}
            <span className='font-medium'>Trials Shop</span> in{' '}
            <span className='font-medium'>Behemoth Trials</span>. We use
            observed drop data to estimate your expected spending on Legendary
            medals and compare it to your 24-hour income in{' '}
            <span className='font-medium'>Trial Coins</span>. The goal is
            simple: stay within budget while maximizing your exposure to
            valuable medals.
          </p>
        </header>

        <RerollPlannerSection
          coinsPerHour={coinsPerHour}
          setCoinsPerHour={setCoinsPerHour}
          best={best}
          dayBudget={dayBudget}
          evPerShop={evPerShop}
          mean={mean}
        />

        <section className='mb-8'>
          <h2 className='text-xl font-semibold'>How to decide your rerolls</h2>
          <div className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 text-justify space-y-3 mt-2'>
            <p>
              When you open the <span className='font-medium'>Trials Shop</span>
              , you see one shop and can reroll up to 11 times (the first reroll
              is free; later costs rise up to 500 Trial Coins). Each additional
              shop you view increases your expected spending because you are
              more likely to see Legendary medals and buy them. Meanwhile, your
              24-hour budget depends only on how many{' '}
              <span className='font-medium'>Trial Coins</span> you earn per
              hour.
            </p>
            <p>
              The expected purchases figure is driven by three items: Legendary
              Medal (25,000), Legendary Lucky (50,000), and Legendary Titan
              (100,000). We multiply their prices by the observed drop rates per
              shop to get a single “EV per shop,” then multiply by how many
              shops you view in a day.
            </p>
            <p>
              The rule is simple: keep rerolling until the{' '}
              <span className='font-medium'>Surplus</span> stays non-negative.
              Because you always buy any medal that appears, this threshold is
              your optimal stopping point for the day.
            </p>
          </div>
        </section>

        <section className='mb-6'>
          <h2 className='text-xl font-semibold'>Reroll outcomes vs budget</h2>
          <p className='text-sm text-muted-foreground mt-1 text-justify'>
            <span className='font-medium'>Shops</span> is how many shop windows
            you’ll see today (initial + rerolls).{' '}
            <span className='font-medium'>Reroll cost</span> is what you pay to
            reroll. <span className='font-medium'>EV purchases</span> is the
            expected Trial Coins spent on medals that appear.{' '}
            <span className='font-medium'>Total expected cost</span> is the sum
            of reroll cost and EV purchases.{' '}
            <span className='font-medium'>Surplus</span> is your 24-hour budget
            minus that total; positive means you’re covered on average.
          </p>

          <div className='mx-auto w-full max-w-3xl rounded-lg border mt-4'>
            <table className='w-full text-sm'>
              <thead className='text-left text-muted-foreground'>
                <tr className='border-b bg-accent/30'>
                  <th className='py-2 px-3'>Shops</th>
                  <th className='py-2 px-3'>Reroll cost</th>
                  <th className='py-2 px-3'>EV purchases</th>
                  <th className='py-2 px-3'>Total expected cost</th>
                  <th className='py-2 px-3'>Surplus</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {rows.map((row) => {
                    const isBest = row.rerolls === best.rerolls
                    return (
                      <motion.tr
                        key={row.rerolls}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 26,
                          mass: 0.3,
                        }}
                        className={`border-b ${isBest ? 'bg-primary/5' : ''}`}
                      >
                        <td className='py-2 px-3'>{row.shops}</td>
                        <td className='py-2 px-3'>
                          {row.rerollCost.toLocaleString()}
                        </td>
                        <td className='py-2 px-3'>
                          {Math.round(row.expectedPurchases).toLocaleString()}
                        </td>
                        <td className='py-2 px-3'>
                          {Math.round(row.totalValue).toLocaleString()}
                        </td>
                        <td
                          className={`py-2 px-3 ${row.surplus >= 0 ? 'text-green-600' : 'text-red-600'}`}
                        >
                          {Math.round(row.surplus).toLocaleString()}
                        </td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className='mb-4'>
          <h2 className='text-xl font-semibold'>Conclusion</h2>
          <p className='mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 text-justify'>
            With{' '}
            <span className='font-medium'>{coinsPerHour.toLocaleString()}</span>{' '}
            Trial Coins/hour, your 24-hour budget is{' '}
            <span className='font-medium'>{dayBudget.toLocaleString()}</span>.
            Based on the observed drop rates and fixed prices, you should reroll
            up to <span className='font-semibold'>{best.rerolls}</span> times,
            for a total of <span className='font-semibold'>{best.shops}</span>{' '}
            shops today. Stop there to keep expected spending within budget.
          </p>
        </section>
      </div>
    </TooltipProvider>
  )
}

/** Vertical, image-first drop rate block (no rounded .webp corners). Hover shows ONLY name + % per slot. */
function DropRateVertical({
  label,
  img,
  perSlotPct,
}: {
  label: string
  img: string
  perSlotPct: number
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className='flex items-center gap-4'>
          <img
            src={img}
            alt={label}
            className='w-16 h-16 object-contain bg-background border' // no rounded corners
            loading='lazy'
          />
          <div className='min-w-0'>
            <div className='text-xs text-muted-foreground'>{label}</div>
            <div className='text-lg font-semibold tabular-nums'>
              {perSlotPct.toFixed(2)}%
              <span className='text-sm font-normal text-muted-foreground'>
                {' '}
                per slot
              </span>
            </div>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <div className='text-xs font-medium'>{label}</div>
        <div className='text-xs'>{perSlotPct.toFixed(2)}% per slot</div>
      </TooltipContent>
    </Tooltip>
  )
}
