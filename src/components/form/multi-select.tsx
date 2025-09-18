import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Check, ChevronsUpDown, X } from 'lucide-react'
import { useState } from 'react'

export type MultiSelectOption<V extends string = string> = {
  value: V
  label: string
}

export function MultiSelectField<V extends string = string>({
  label,
  options,
  placeholder = 'Select…',
  clearable = true,
}: {
  label: string
  options: MultiSelectOption<V>[]
  placeholder?: string
  clearable?: boolean
}) {
  const field = useFieldContext<V[]>()
  const value = (field.state.value ?? []) as V[]
  const set = new Set(value)
  const [open, setOpen] = useState(false)
  const id = field.name

  function toggle(v: V) {
    const next = new Set(set)
    if (next.has(v)) next.delete(v)
    else next.add(v)
    field.handleChange(Array.from(next))
  }

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={id}>{label}</Label>

        <div className='flex flex-wrap gap-1'>
          {value.length === 0 ? (
            <span className='text-sm text-muted-foreground'>None selected</span>
          ) : (
            value.map((v) => {
              const opt = options.find((o) => o.value === v)
              const text = opt?.label ?? (v as string)
              return (
                <Badge key={v} variant='secondary' className='gap-1'>
                  {text}
                  <X
                    className='h-3 w-3 cursor-pointer opacity-70'
                    onClick={() =>
                      field.handleChange(value.filter((x) => x !== v))
                    }
                  />
                </Badge>
              )
            })
          )}
        </div>

        <div className='flex items-center gap-2'>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                id={id}
                type='button'
                variant='outline'
                onBlur={field.handleBlur}
                className='justify-between w-full sm:w-[320px]'
              >
                {placeholder}
                <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
              </Button>
            </PopoverTrigger>
            <PopoverContent className='p-0 w-[320px]'>
              <Command>
                <CommandInput placeholder='Filter…' />
                <CommandEmpty>No results.</CommandEmpty>
                <CommandGroup className='max-h-64 overflow-auto'>
                  {options.map((opt) => {
                    const active = set.has(opt.value)
                    return (
                      <CommandItem
                        key={opt.value}
                        onSelect={() => toggle(opt.value)}
                        className='cursor-pointer'
                      >
                        <Check
                          className={`mr-2 h-4 w-4 ${active ? 'opacity-100' : 'opacity-0'}`}
                        />
                        {opt.label}
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>

          {clearable && value.length > 0 && (
            <Button
              type='button'
              variant='ghost'
              onClick={() => field.handleChange([])}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
