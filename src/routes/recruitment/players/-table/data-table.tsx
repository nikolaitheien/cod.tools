import { DataTablePagination } from '@/components/table/pagination'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { PlayerDialog } from '@/routes/recruitment/players/-player-dialog/player-dialog'
import { PlayerRegisterForm } from '@/routes/recruitment/players/-player-form/form'
import type { User } from '@supabase/supabase-js'
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type Row,
  type RowPinningState,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from '@tanstack/react-table'
import { PlusIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  user?: User | null
}

export function DataTable<
  TData extends { id: string; user_id: string },
  TValue,
>({ columns, data, user }: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    account_id: false,
    season: false,
    kingdom: false,
    languages: false,
    is_rally_lead: false,
  })
  const [selected, setSelected] = useState<TData | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const myRowId = useMemo(() => {
    if (!user?.id) return null
    const mine = data.find((d) => d.user_id === user.id)
    return mine?.id ?? null
  }, [user?.id, data])

  const rowPinning: RowPinningState = useMemo(
    () => (myRowId ? { top: [myRowId], bottom: [] } : { top: [], bottom: [] }),
    [myRowId]
  )

  const handleRowOpen = (row: Row<TData>) => {
    setSelected(row.original)
    setDialogOpen(true)
  }

  const table = useReactTable<TData>({
    data,
    columns,
    state: { sorting, columnFilters, columnVisibility, rowPinning },
    enableRowPinning: true,
    keepPinnedRows: true,
    getRowId: (r) => r.id,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    meta: { user },
  })

  const renderRow = (row: Row<TData>) => (
    <TableRow
      key={row.id}
      data-state={row.getIsSelected() && 'selected'}
      className={
        row.getIsPinned() ? 'bg-secondary/30 cursor-pointer' : 'cursor-pointer'
      }
      onClick={() => handleRowOpen(row)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleRowOpen(row)
        }
      }}
      role='button'
      tabIndex={0}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  )

  return (
    <div>
      <div className='flex items-center gap-2 mb-2'>
        {!user?.id ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className='inline-block'>
                  <Button disabled>
                    <PlusIcon className='mr-2 h-4 w-4' />
                    Register
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>
                Only signed-in users can register.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : !!myRowId ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className='inline-block'>
                  <Button disabled>
                    <PlusIcon className='mr-2 h-4 w-4' />
                    Register
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>You can only register once.</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : (
          <PlayerRegisterForm mode='create' userId={user.id} />
        )}
      </div>

      <div className='overflow-hidden rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id}>
                    {h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getTopRows().map(renderRow)}
            {table.getCenterRows().length ? (
              table.getCenterRows().map(renderRow)
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
            {table.getBottomRows().map(renderRow)}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-end space-x-2 py-4'>
        <DataTablePagination table={table} />
      </div>

      <PlayerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        player={
          selected as unknown as
            | import('@/routes/recruit/player/-shared/types').PlayerRow
            | null
        }
        user={user ?? null}
      />
    </div>
  )
}
