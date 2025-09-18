import FluidHeading from '@/components/fluid-heading'
import { Card, CardContent } from '@/components/ui/card'
import { formatYearMonthIso } from '@/lib/dayjs'
import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { TrophyIcon } from 'lucide-react'
import { getBannerThumbUrl, getBannerUrl } from './-assets/banner'

export const Route = createFileRoute('/gh-heatmap/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className='w-full'>
      <FluidHeading title='Great Heights Heatmap' Icon={TrophyIcon} />
      <p className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 max-w-prose mb-10'>
        Browse Great Heights heatmaps. This can be a useful tool if you're
        thinking of competing in an upcoming event, and would like to know where
        there usually is less activity, so you can get the most bang for your
        buck. Each heatmap colors server groups by the points achieved by the{' '}
        <span className='font-medium'>10th</span> player. Light green means the
        10th ranked player got between 0-10m points, and dark red means the 10th
        ranked player got over 40m points.
      </p>

      {/* 2-column responsive grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8'>
        <HeatmapIndexCard title='Infantry (DEF)' date='2025-07' side='left' />
        <HeatmapIndexCard title='Cavalry (HP)' date='2025-04' side='right' />
        <HeatmapIndexCard title='Marksman (ATK)' date='2024-12' side='left' />
      </div>
    </div>
  )
}

function HeatmapIndexCard({
  title,
  date,
  side,
}: {
  title: string
  date: string
  side: 'left' | 'right'
}) {
  const isRight = side === 'right'
  const banner = getBannerUrl(date)
  const thumb = getBannerThumbUrl(date)

  return (
    <Link
      to='/gh-heatmap/$date'
      params={{ date }}
      className='block group focus:outline-none'
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Card className='relative overflow-hidden border-0 shadow-md'>
          <div className='absolute inset-0 transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.05] group-hover:translate-y-1'>
            {/* Thumb layer (blurred background) */}
            {thumb && (
              <div
                aria-hidden
                className='absolute inset-0 z-0'
                style={{
                  backgroundImage: `url(${thumb})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'blur(8px)', // blur only the thumb layer
                  transform: 'translateZ(0)', // optional: avoid flicker on some GPUs
                }}
              />
            )}

            {/* Base full image */}
            {banner && (
              <img
                src={banner}
                alt=''
                loading='eager'
                fetchPriority='high'
                decoding='async'
                className='absolute inset-0 z-10 h-full w-full object-cover saturate-[.15]'
              />
            )}

            {/* Overlay with clip-path effect */}
            {banner && (
              <img
                src={banner}
                alt=''
                loading='eager'
                fetchPriority='high'
                decoding='async'
                className='absolute inset-0 z-20 h-full w-full object-cover will-change-[clip-path] transition-[clip-path] duration-1000 ease-out [--clip-x:0%] [--clip-y:0%] [--clip-size:0%] group-hover:[--clip-size:160%] [clip-path:circle(var(--clip-size)_at_var(--clip-x)_var(--clip-y))]'
                style={
                  isRight
                    ? ({
                        ['--clip-x' as any]: '100%',
                        ['--clip-y' as any]: '0%',
                      } as React.CSSProperties)
                    : ({
                        ['--clip-x' as any]: '0%',
                        ['--clip-y' as any]: '0%',
                      } as React.CSSProperties)
                }
              />
            )}
          </div>

          <CardContent
            className={`relative z-10 p-4 sm:p-6 md:p-8 min-h-[140px] sm:min-h-[180px] md:min-h-[220px] flex items-center ${
              isRight ? 'justify-end text-right' : 'justify-start text-left'
            }`}
          >
            <div>
              <div className='text-base uppercase tracking-wide text-background/90 drop-shadow'>
                {formatYearMonthIso(date)}
              </div>
              <div className='text-2xl font-semibold text-background drop-shadow'>
                {title}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  )
}
