import type { QueueType, Source } from '@/types/speedup'
import type { ColumnDef } from '@tanstack/react-table'

export interface Offer {
  source: Source
  item: { scope: QueueType; durationMin: number }
  amount: number
  price: { currency: 'gems'; current: number }
  salePct?: number
  metrics?: { totalMinutes: number; minutesPerGem: number }
}

export const columns: ColumnDef<Offer>[] = [
  {
    id: 'source',
    accessorKey: 'source',
    header: 'Source',
    cell: ({ row }) => row.original.source,
    enableSorting: true,
  },
  {
    id: 'scope',
    accessorFn: (row) => row.item.scope,
    header: 'Scope',
    cell: ({ row }) => row.original.item.scope,
    enableSorting: true,
  },
  {
    id: 'durationMin',
    accessorFn: (row) => row.item.durationMin,
    header: 'Unit (min)',
    cell: ({ row }) => row.original.item.durationMin,
    enableSorting: true,
  },
  {
    id: 'amount',
    accessorKey: 'amount',
    header: 'Amount',
    enableSorting: true,
  },
  {
    id: 'price',
    accessorFn: (row) => row.price.current,
    header: 'Price (gems)',
    cell: ({ row }) => row.original.price.current,
    enableSorting: true,
  },
  {
    id: 'totalMinutes',
    accessorFn: (row) =>
      row.metrics?.totalMinutes ?? row.item.durationMin * row.amount,
    header: 'Total (min)',
    cell: ({ row }) =>
      row.original.metrics?.totalMinutes ??
      row.original.item.durationMin * row.original.amount,
    enableSorting: true,
  },
  {
    id: 'minutesPerGem',
    accessorFn: (row) =>
      row.metrics?.minutesPerGem ??
      (row.item.durationMin * row.amount) / row.price.current,
    header: 'Min / Gem',
    cell: ({ getValue }) => {
      const v = getValue<number>()
      return Number.isFinite(v) ? v.toFixed(4) : '—'
    },
    enableSorting: true,
  },
  {
    id: 'salePct',
    accessorKey: 'salePct',
    header: 'Sale (%)',
    cell: ({ row }) => row.original.salePct ?? '—',
    enableSorting: true,
  },
]
