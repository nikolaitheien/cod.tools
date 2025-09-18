import { DeleteButton } from '@/components/delete-button'
import { EditButton } from '@/components/edit-button'
import { DataTableColumnHeader } from '@/components/table/column-header'
import { DataTableViewOptions } from '@/components/table/view-options'
import { TroopBadges } from '@/components/troop-badge'
import { useDeleteMyPlayerWithToast } from '@/hooks/use-mutation'
import { PlayerRegisterForm } from '@/routes/recruitment/players/-player-form/form'
import { formatBool } from '@/routes/recruitment/players/-shared/format-bool'
import { formatList } from '@/routes/recruitment/players/-shared/format-list'
import { formatNumber } from '@/routes/recruitment/players/-shared/format-number'
import { formatRegion } from '@/routes/recruitment/players/-shared/format-region'
import { formatSeason } from '@/routes/recruitment/players/-shared/format-season'
import { toFormValues } from '@/routes/recruitment/players/-shared/mappers'
import type { PlayerRow } from '@/routes/recruitment/players/-shared/types'
import type { User } from '@supabase/supabase-js'
import { createColumnHelper, type ColumnDef } from '@tanstack/react-table'
import { UserIcon } from 'lucide-react'
import { titleFor, titleForColumn } from './titles'

type TableMeta = {
  user: User | null
}

const columnHelper = createColumnHelper<PlayerRow>()

export const columns: ColumnDef<PlayerRow, any>[] = [
  columnHelper.accessor('name', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('name')} />
    ),
    filterFn: 'includesString',
    enableSorting: true,
    enableHiding: false,
    cell: (c) => {
      const meta = c.table.options.meta as
        | { user: { id: string } | null }
        | undefined
      if (!meta || !meta.user) return c.getValue()
      return meta.user.id === c.row.original.user_id ? (
        <div className='flex gap-2'>
          <UserIcon size={16} />
          {c.getValue()}
        </div>
      ) : (
        c.getValue()
      )
    },
  }),

  columnHelper.accessor('account_id', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('account_id')} />
    ),
    enableSorting: true,
  }),

  columnHelper.accessor('region', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('region')} />
    ),
    cell: (c) => formatRegion(c.getValue()),
    enableSorting: true,
  }),

  columnHelper.accessor('season', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('season')} />
    ),
    cell: (c) => formatSeason(c.getValue()),
    enableSorting: true,
  }),

  columnHelper.accessor('kingdom', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('kingdom')} />
    ),
    enableSorting: true,
  }),

  columnHelper.accessor('languages', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('languages')} />
    ),
    cell: (c) => formatList(c.getValue()),
    enableSorting: true,
    filterFn: 'arrIncludesSome',
  }),

  columnHelper.accessor('is_rally_lead', {
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title={titleFor('is_rally_lead')}
      />
    ),
    cell: (c) => formatBool(c.getValue()),
    enableSorting: true,
  }),

  columnHelper.accessor('troop_types', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('troop_types')} />
    ),
    cell: (c) => <TroopBadges troops={c.getValue()} />,
    enableSorting: false,
    filterFn: 'arrIncludesSome',
  }),

  columnHelper.accessor('power', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('power')} />
    ),
    cell: (c) => formatNumber(c.getValue()),
    enableSorting: true,
    meta: { align: 'right' as const },
  }),

  columnHelper.accessor('killed', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('killed')} />
    ),
    cell: (c) => formatNumber(c.getValue()),
    enableSorting: true,
    meta: { align: 'right' as const },
  }),

  columnHelper.accessor('dead', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('dead')} />
    ),
    cell: (c) => formatNumber(c.getValue()),
    enableSorting: true,
    meta: { align: 'right' as const },
  }),

  columnHelper.accessor('healed', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title={titleFor('healed')} />
    ),
    cell: (c) => formatNumber(c.getValue()),
    enableSorting: true,
    filterFn: 'inNumberRange',
    meta: { align: 'right' as const },
  }),

  columnHelper.display({
    id: 'actions',
    header: ({ table }) => (
      <div className='flex w-full justify-end'>
        <div className='flex w-full justify-end'>
          <DataTableViewOptions
            table={table}
            format='icon'
            titleForColumn={titleForColumn}
          />
        </div>
      </div>
    ),
    cell: (c) => {
      const meta = c.table.options.meta as TableMeta | undefined
      const row = c.row.original
      const userId = meta?.user?.id ?? ''
      const del = useDeleteMyPlayerWithToast(userId)

      if (!meta?.user) return null
      if (meta.user.id !== row.user_id) return null

      return (
        <div
          className='flex justify-end gap-1'
          onClick={(e) => e.stopPropagation()}
        >
          <PlayerRegisterForm
            mode='edit'
            userId={userId}
            initialValues={toFormValues(row)}
            trigger={<EditButton format='icon' />}
          />

          <DeleteButton
            description='This action cannot be undone. This will permanently delete your record.'
            onConfirm={() => del.mutate(row.id)}
            disabled={del.isPending}
          />
        </div>
      )
    },
  }),
]
