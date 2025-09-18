import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type NumericFieldProps = {
  label: string
  placeholder?: string
  allowEmpty?: boolean
}

export const NumericField = ({
  label,
  placeholder,
  allowEmpty = false,
}: NumericFieldProps) => {
  const field = useFieldContext<string>()

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={field.name}>{label}</Label>
        <Input
          id={field.name}
          inputMode='numeric'
          pattern='\d*'
          placeholder={placeholder}
          value={field.state.value ?? ''}
          onChange={(e) => {
            const next = e.target.value.replace(/\D+/g, '')
            if (!allowEmpty && next === '' && field.state.value) {
              return
            }
            field.handleChange(next)
          }}
          onBlur={field.handleBlur}
          autoComplete='off'
        />
      </div>
      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
