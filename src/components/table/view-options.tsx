import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu'
import type { Column, Table } from '@tanstack/react-table'
import { Settings2Icon } from 'lucide-react'

type TitleMapper<TData> = (column: Column<TData, unknown>) => string

type Props<TData> = {
  table: Table<TData>
  format?: 'icon' | 'full'
  titleForColumn?: TitleMapper<TData>
}

function defaultTitle<TData>(column: Column<TData, unknown>): string {
  const h = column.columnDef.header as unknown
  if (typeof h === 'string') return h
  return String(column.id)
}

export function DataTableViewOptions<TData>({
  table,
  format,
  titleForColumn,
}: Props<TData>) {
  const cols = table
    .getAllLeafColumns()
    .filter((column) => typeof column.accessorFn !== 'undefined')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          size='sm'
          className='ml-auto hidden h-8 lg:flex'
        >
          {format === 'full' ? (
            <>
              <Settings2Icon className='h-4 w-4 mr-2' />
              View
            </>
          ) : (
            <Settings2Icon className='h-4 w-4' />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-[220px]'>
        <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {cols.map((column) => {
          const label = titleForColumn
            ? titleForColumn(column)
            : defaultTitle(column)
          const canHide = column.getCanHide()
          return (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={column.getIsVisible()}
              disabled={!canHide}
              onCheckedChange={(v) => canHide && column.toggleVisibility(!!v)}
              onSelect={(e) => e.preventDefault()}
            >
              {label}
            </DropdownMenuCheckboxItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
