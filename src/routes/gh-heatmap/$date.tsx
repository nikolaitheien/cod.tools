import FluidHeading from '@/components/fluid-heading'
import { KingdomSearch } from '@/components/kingdom-search'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatYearMonthIso } from '@/lib/dayjs'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ChevronDownIcon, FilterIcon, TrophyIcon } from 'lucide-react'
import { useDeferredValue, useMemo, useState } from 'react'
import { assertValidDate, hasData, loadData } from './-assets/data'
import { getIconUrl, hasIcon } from './-assets/icons'
import { Cell } from './-cell'
import { Legend } from './-legend'
import type { SortKeyCombined } from './-types'
import { SORT_OPTIONS, hasAllianceIncludes, labelForSort } from './-utils'

export const Route = createFileRoute('/gh-heatmap/$date')({
  beforeLoad: ({ params }) => {
    const { date } = params
    assertValidDate(date)
    if (!hasData(date)) throw new Error(`No data file for ${date}.`)
    if (!hasIcon(date)) throw new Error(`No icon for ${date}.`)
  },

  loader: async ({ params, context }) => {
    await context.qc.ensureQueryData({
      queryKey: ['gh-heatmap', params.date],
      queryFn: () => loadData(params.date),
      staleTime: Infinity,
      gcTime: Infinity,
    })
    return null
  },

  component: RouteComponent,
})

function RouteComponent() {
  const { date } = Route.useParams()
  const [sortKey, setSortKey] = useState<SortKeyCombined>('group-asc')
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  const headerQ = useQuery({
    queryKey: ['gh-heatmap', date],
    queryFn: () => loadData(date),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  })

  const data = headerQ.data!

  const filtered = useMemo(() => {
    const q = deferredQuery.trim()
    const serverId = q ? Number(q) : NaN
    const [key, dir] = sortKey.split('-') as [
      'group' | 'rank10',
      'asc' | 'desc',
    ]
    return data.data
      .filter((g) =>
        Number.isFinite(serverId)
          ? g.servers.some((s) => s.number === serverId)
          : q.length > 0
            ? hasAllianceIncludes(g, q)
            : true
      )
      .sort((a, b) => {
        const ka = key === 'group' ? a.group : a.rank10
        const kb = key === 'group' ? b.group : b.rank10
        return dir === 'asc' ? ka - kb : kb - ka
      })
  }, [data.data, deferredQuery, sortKey])

  const ghIcon = getIconUrl(date) ?? '/fallback-icon.svg'

  return (
    <div className='w-full'>
      <FluidHeading
        title='Great Heights Heatmap'
        Icon={TrophyIcon}
        backTo='/gh-heatmap'
      />

      <div className='grid gap-8 md:grid-cols-3 items-start mb-12'>
        <div className='md:col-span-2'>
          <div className='flex flex-col md:flex-row items-center gap-6'>
            <img
              src={ghIcon}
              alt='Great Heights heatmap icon'
              width={80}
              height={80}
              className='w-20 h-20 flex-shrink-0 object-contain'
            />
            <div>
              <h2 className='text-base font-bold'>{data.name}</h2>
              <p className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 max-w-prose'>
                A heatmap for the {formatYearMonthIso(date)} Great Heights
                event. A shoutout to{' '}
                <a
                  href='https://www.youtube.com/@JustKillam'
                  target='_blank'
                  rel='noreferrer'
                  className='underline underline-offset-2 font-medium'
                >
                  JustKillam
                </a>{' '}
                for collecting all the data. Watch his video{' '}
                <a
                  href={data.data_source}
                  target='_blank'
                  rel='noreferrer'
                  className='underline underline-offset-2 font-medium'
                >
                  here
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-4 mb-4'>
        <div className='flex flex-col md:flex-row md:items-end gap-3'>
          <div className='space-y-1 w-full md:w-80'>
            <label htmlFor='search' className='text-sm text-muted-foreground'>
              Find server
            </label>
            <KingdomSearch
              id='search'
              value={query}
              onChange={setQuery}
              placeholder='e.g. 176 or EIS'
            />
          </div>

          <div className='space-y-1'>
            <span className='text-sm text-muted-foreground'>Sort</span>
            <div className='flex items-center gap-2'>
              <Select
                value={sortKey}
                onValueChange={(v) => setSortKey(v as SortKeyCombined)}
              >
                <SelectTrigger className='inline-flex items-center gap-2 min-w-[180px]'>
                  <FilterIcon className='h-4 w-4' />
                  <SelectValue placeholder={labelForSort(sortKey)} />
                  <ChevronDownIcon className='h-4 w-4' />
                </SelectTrigger>
                <SelectContent align='start' className='w-56'>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.key} value={opt.key}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className='min-w-[360px]'>
          <Legend />
        </div>
      </div>

      <div
        className='grid auto-rows-fr mt-7 justify-center'
        style={{
          ['--gap' as any]: 'clamp(0.5rem, 1vw, 0.75rem)',
          ['--cell-min' as any]: '92px',
          ['--cell-ideal' as any]:
            'calc((min(100%, 1600px) - (9 * var(--gap))) / 10)',
          ['--cell-max' as any]: '160px',
          ['--cell' as any]:
            'clamp(var(--cell-min), var(--cell-ideal), var(--cell-max))',
          gap: 'var(--gap)',
          gridTemplateColumns:
            'repeat(auto-fill, minmax(var(--cell), var(--cell)))',
        }}
      >
        {filtered.map((g) => (
          <div key={g.group} className='will-change-auto'>
            <Cell g={g} q={query} />
          </div>
        ))}
      </div>
    </div>
  )
}
