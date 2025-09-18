import { useAlliancesQuery } from '@/api/alliances'
import FluidHeading from '@/components/fluid-heading'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { KingdomCards } from '@/routes/recruitment/kingdoms/-cards'
import { createFileRoute } from '@tanstack/react-router'
import { CrownIcon, Loader2Icon, Search as SearchIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

export const Route = createFileRoute('/recruitment/kingdoms/')({
  component: RouteComponent,
})

function RouteComponent() {
  const {
    data = [],
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = useAlliancesQuery()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim()
    if (!q) return data
    const asNum = Number(q)
    if (Number.isFinite(asNum)) {
      return data.filter((k) => k.kingdom === asNum)
    }
    const needle = normalizeTag(q)
    return data.filter((k) => normalizeTag(k.alliance).includes(needle))
  }, [data, query])

  return (
    <div className='w-full'>
      <FluidHeading title='Kingdoms' Icon={CrownIcon} />
      <p className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 max-w-prose mb-6'>
        Kingdoms can publish openings with requirements and contact options.
        Browse cards and reach out to officers.
      </p>

      <div className='mb-6 w-full max-w-lg'>
        <label
          htmlFor='search'
          className='block text-sm text-muted-foreground mb-1'
        >
          Search by kingdom name or number
        </label>
        <div className='relative'>
          <SearchIcon className='absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
          <Input
            id='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='e.g. 176 or EIS'
            className='pl-8'
          />
        </div>
      </div>

      {isLoading && (
        <div
          className='flex items-center gap-2 text-sm text-muted-foreground mb-6'
          aria-live='polite'
        >
          <Loader2Icon className='h-4 w-4 animate-spin' />
          Loading kingdoms…
        </div>
      )}

      {isError && (
        <Alert variant='destructive' className='mb-6'>
          <AlertTitle>Failed to load kingdoms</AlertTitle>
          <AlertDescription className='flex items-center justify-between gap-4'>
            <span>
              {(error as { message?: string })?.message ?? 'Unknown error'}
            </span>
            <Button
              onClick={() => refetch()}
              size='sm'
              variant='outline'
              disabled={isFetching}
            >
              {isFetching ? (
                <>
                  <Loader2Icon className='h-4 w-4 animate-spin mr-2' />
                  Retrying…
                </>
              ) : (
                'Retry'
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {!isLoading && !isError ? <KingdomCards data={filtered} /> : null}
    </div>
  )
}

function normalizeTag(s: string) {
  return s
    .toLowerCase()
    .replace(/\[(.*?)\]/g, '$1')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
