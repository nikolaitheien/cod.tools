import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type TextareaFieldProps = {
  label: string
  placeholder?: string
}

export const TextareaField = ({ label, placeholder }: TextareaFieldProps) => {
  const field = useFieldContext<string>()
  const id = field.name

  return (
    <div className='grid gap-2'>
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        value={field.state.value ?? ''}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
      />
      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
