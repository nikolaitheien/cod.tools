import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

export type CheckboxGroupFieldProps<T extends string = string> = {
  label: string
  options: T[]
}

export function CheckboxGroupField<T extends string = string>({
  label,
  options,
}: CheckboxGroupFieldProps<T>) {
  const field = useFieldContext<T[]>()
  const current = field.state.value ?? []
  const baseId = field.name

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={baseId}>{label}</Label>

        <div className='grid max-h-56 grid-cols-2 gap-2 overflow-auto rounded border p-2'>
          {options.map((opt) => {
            const checked = current.includes(opt)
            const id = `${baseId}-${opt}`
            return (
              <div key={opt} className='flex items-center gap-2 text-sm'>
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={(v) => {
                    const next = new Set(current)
                    if (v === true) next.add(opt)
                    else next.delete(opt)
                    field.handleChange([...next])
                  }}
                />
                <Label htmlFor={id} className='cursor-pointer'>
                  {opt}
                </Label>
              </div>
            )
          })}
        </div>
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
