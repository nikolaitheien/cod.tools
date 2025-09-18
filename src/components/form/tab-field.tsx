import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

type TabOption = { value: string; label: string }

type TabFieldProps = {
  label: string
  options: TabOption[]
  disabled?: boolean
}

export const TabField = ({ label, options, disabled }: TabFieldProps) => {
  const field = useFieldContext<string>()
  const id = field.name

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={id}>{label}</Label>

        <Tabs
          value={field.state.value ?? ''}
          onValueChange={(v) => field.handleChange(v)}
        >
          <TabsList className='grid grid-cols-2'>
            {options.map((opt) => (
              <TabsTrigger
                key={opt.value}
                value={opt.value}
                onBlur={field.handleBlur}
                disabled={disabled}
              >
                {opt.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
