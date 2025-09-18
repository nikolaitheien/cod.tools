import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

type RadioGroupOption = {
  value: string
  label: React.ReactNode
  description?: string
}

type RadioGroupFieldProps = {
  label: string
  options: RadioGroupOption[]
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
}

export const RadioGroupField = ({
  label,
  options,
  orientation = 'horizontal',
  disabled,
}: RadioGroupFieldProps) => {
  const field = useFieldContext<string>()

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label className='block'>{label}</Label>
      </div>

      <RadioGroup
        value={field.state.value ?? ''}
        onValueChange={(v) => field.handleChange(v)}
        className={
          orientation === 'vertical' ? 'grid gap-3' : 'flex flex-wrap gap-6'
        }
        aria-invalid={field.state.meta.errors.length ? true : undefined}
      >
        {options.map((opt) => {
          const id = `${field.name}-${String(opt.value)}`
          return (
            <div key={String(opt.value)} className='flex items-start gap-2'>
              <RadioGroupItem id={id} value={opt.value} disabled={disabled} />
              <div className='grid gap-0.5 leading-tight'>
                <Label
                  htmlFor={id}
                  className={`cursor-pointer ${disabled ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  {opt.label}
                </Label>
                {opt.description ? (
                  <p className='text-xs text-muted-foreground'>
                    {opt.description}
                  </p>
                ) : null}
              </div>
            </div>
          )
        })}
      </RadioGroup>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
