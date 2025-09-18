import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type TextFieldProps = {
  label: string
  placeholder?: string
  disabled?: boolean
  maxLength?: number
}

export const TextField = ({
  label,
  placeholder,
  disabled,
  maxLength,
}: TextFieldProps) => {
  const field = useFieldContext<string>()
  const id = field.name

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={id}>{label}</Label>
        <Input
          id={id}
          placeholder={placeholder}
          value={field.state.value ?? ''}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          disabled={disabled}
          maxLength={maxLength}
        />
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
