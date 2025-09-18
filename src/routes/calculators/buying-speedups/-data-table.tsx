import { DataTablePagination } from '@/components/table/pagination'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnOrderState,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pagination?: boolean
  initialPageSize?: number
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination = true,
  initialPageSize = 20,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([])

  useEffect(() => {
    if (columnOrder.length === 0 && columns.length > 0) {
      const ids =
        // @ts-expect-error - columns may have id or accessorKey; TanStack will resolve
        columns.map((c) => (c.id ?? c.accessorKey) as string).filter(Boolean)
      setColumnOrder(ids)
    }
  }, [columns])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnOrder,
      pagination: { pageIndex: 0, pageSize: initialPageSize },
    },
    onSortingChange: setSorting,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: pagination ? getPaginationRowModel() : undefined,
    manualPagination: false,
    debugTable: false,
  })

  const leaf = table.getAllLeafColumns()
  const ids = leaf.map((c) => c.id)

  const move = (id: string, dir: -1 | 1) => {
    setColumnOrder((prev) => {
      const curr = prev.length ? [...prev] : [...ids]
      const i = curr.indexOf(id)
      if (i < 0) return curr
      const j = i + dir
      if (j < 0 || j >= curr.length) return curr
      const next = [...curr]
      const [col] = next.splice(i, 1)
      next.splice(j, 0, col)
      return next
    })
  }

  const reset = () => setColumnOrder([...ids])

  return (
    <div className='space-y-3'>
      <div className='flex items-center justify-between'>
        <div className='text-sm text-muted-foreground'>
          {data.length} row{data.length === 1 ? '' : 's'}
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant='outline' size='sm'>
              Reorder columns
            </Button>
          </DialogTrigger>
          <DialogContent className='sm:max-w-md'>
            <DialogHeader>
              <DialogTitle>Column order</DialogTitle>
            </DialogHeader>
            <div className='space-y-2'>
              {leaf.map((c) => (
                <div
                  key={c.id}
                  className='flex items-center justify-between rounded-md border p-2'
                >
                  <div className='font-mono text-sm'>{c.id}</div>
                  <div className='flex gap-1'>
                    <Button
                      variant='outline'
                      size='icon'
                      className='h-8 w-8'
                      onClick={() => move(c.id, -1)}
                    >
                      <ArrowUp className='h-4 w-4' />
                    </Button>
                    <Button
                      variant='outline'
                      size='icon'
                      className='h-8 w-8'
                      onClick={() => move(c.id, 1)}
                    >
                      <ArrowDown className='h-4 w-4' />
                    </Button>
                  </div>
                </div>
              ))}
              <Separator />
              <div className='flex justify-end'>
                <Button variant='ghost' onClick={reset}>
                  <RotateCcw className='mr-2 h-4 w-4' />
                  Reset
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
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
          </TableBody>
        </Table>
      </div>

      {pagination ? (
        <div className='flex items-center justify-end py-2'>
          <DataTablePagination table={table} />
        </div>
      ) : null}
    </div>
  )
}
