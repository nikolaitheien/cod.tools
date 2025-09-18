import { Link } from '@tanstack/react-router'
import {
  BookOpen,
  CalculatorIcon,
  ChevronRight,
  CrownIcon,
  Map,
  UsersIcon,
} from 'lucide-react'
import * as React from 'react'
import { banner } from './-assets/banners'

type GridWidgetCardProps = {
  to: string
  title: string
  description: string
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  bannerSrc?: string
  className?: string
}

export function GridWidgetCard({
  to,
  title,
  description,
  Icon,
  bannerSrc = '/alliance-banner.png',
}: GridWidgetCardProps) {
  const src = bannerSrc.startsWith('/') ? bannerSrc : `/${bannerSrc}`

  return (
    <>
      <Link to={to} className='block h-full focus:outline-none'>
        <div className='group relative h-full min-h-[180px] overflow-hidden rounded-2xl ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'>
          <img
            src={src}
            alt={`${title} banner`}
            className='absolute inset-0 h-full w-full object-cover blur-md brightness-[0.9] saturate-[0.9]'
          />

          <div className='absolute inset-0 bg-black/30' />
          <div
            className='pointer-events-none absolute inset-0'
            style={{
              boxShadow:
                'inset 0 0 0 1px rgba(0,0,0,0.06), inset 0 -80px 120px -40px rgba(0,0,0,0.6)',
            }}
          />

          <div className='relative z-10 flex h-full flex-col justify-center px-5 py-4'>
            <div className='flex items-center gap-3'>
              <span className='inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/20'>
                <Icon className='h-5 w-5 text-foreground' />
              </span>
              <h3 className='text-lg font-semibold leading-tight text-foreground drop-shadow-sm'>
                {title}
              </h3>
            </div>

            <p className='mt-2 line-clamp-2 max-w-[52ch] text-sm text-muted-foreground'>
              {description}
            </p>
          </div>

          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4'>
            <ChevronRight className='h-8 w-8 opacity-70 transition-transform duration-300 group-hover:translate-x-1' />
          </div>

          <div className='absolute inset-0 rounded-2xl ring-0 ring-indigo-500/0 transition-all duration-300 group-hover:ring-2 group-hover:ring-indigo-400/40' />
        </div>
      </Link>
    </>
  )
}

export function GridWidget() {
  return (
    <div className='grid grid-cols-2 gap-4 [grid-auto-rows:180px]'>
      <GridWidgetCard
        to='/recruitment/players'
        title='Player recruitment'
        description='Register yourself so alliance recruiters can find you!'
        Icon={UsersIcon}
        bannerSrc={banner('player-banner')}
      />

      <GridWidgetCard
        to='/recruitment/alliances'
        title='Alliance recruitment'
        description='An alliance recruitment board, maintained by R5s and recruitment officers.'
        Icon={CrownIcon}
        bannerSrc={banner('alliance-banner')}
      />

      <GridWidgetCard
        to='/calculators'
        title='Calculators'
        description='Various calculators for Call of Dragons'
        Icon={CalculatorIcon}
        bannerSrc={banner('calc-banner')}
      />

      <GridWidgetCard
        to='/gh-heatmap'
        title='GH Heatmap'
        description='Visualize the Great Heights event in a new way, and discover hotspots.'
        Icon={Map}
        bannerSrc={banner('gh-heatmap-banner')}
      />

      <GridWidgetCard
        to='/guides'
        title='Guides'
        description='Step-by-step strategies, best practices, and onboarding walkthroughs.'
        Icon={BookOpen}
        bannerSrc={banner('alliance-banner')}
      />
    </div>
  )
}
