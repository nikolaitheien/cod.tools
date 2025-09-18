import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'
import { columns, type Offer } from './-columns'
import { DataTable } from './-data-table'

export const Route = createFileRoute('/calculators/buying-speedups/')({
  component: RouteComponent,
})

function computeMetrics(o: Offer): Offer {
  const totalMinutes = o.metrics?.totalMinutes ?? o.item.durationMin * o.amount
  const minutesPerGem =
    o.metrics?.minutesPerGem ?? totalMinutes / o.price.current
  return {
    ...o,
    metrics: { totalMinutes, minutesPerGem },
  }
}

function RouteComponent() {
  const [data, setData] = React.useState<Offer[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const ac = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(null)

        // Files in /public are served from the app root:
        // /public/speedup-sources.json => GET /speedup-sources.json
        const res = await fetch('/speedup-sources.json', {
          signal: ac.signal,
          cache: 'no-store',
        })
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} ${res.statusText}`)
        }
        const raw = (await res.json()) as unknown

        // Trust the file shape; defensively compute missing metrics.
        const normalized = Array.isArray(raw)
          ? (raw as Offer[]).map(computeMetrics)
          : []

        setData(normalized)
      } catch (e: unknown) {
        if ((e as any)?.name === 'AbortError') return
        setError(
          e instanceof Error ? e.message : 'Failed to load speedup sources.'
        )
      } finally {
        setLoading(false)
      }
    }

    load()
    return () => ac.abort()
  }, [])

  if (loading) {
    return (
      <div className='space-y-4'>
        <h1 className='text-2xl font-semibold tracking-tight'>
          Buying Speedups
        </h1>
        <p className='text-sm text-muted-foreground'>
          Compare offers by minutes per gem. Use “Reorder columns” to change the
          column order.
        </p>
        <div className='space-y-2'>
          <Skeleton className='h-10 w-full' />
          <Skeleton className='h-10 w-full' />
          <Skeleton className='h-10 w-full' />
          <Skeleton className='h-24 w-full' />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='space-y-4'>
        <h1 className='text-2xl font-semibold tracking-tight'>
          Buying Speedups
        </h1>
        <Alert variant='destructive'>
          <AlertTitle>Load error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const rows = data ?? []

  return (
    <div className='space-y-4'>
      <h1 className='text-2xl font-semibold tracking-tight'>Buying Speedups</h1>
      <p className='text-sm text-muted-foreground'>
        Compare offers by minutes per gem. Use “Reorder columns” to change the
        column order. Pagination is enabled.
      </p>
      <DataTable
        columns={columns}
        data={rows}
        pagination
        initialPageSize={20}
      />
    </div>
  )
}
