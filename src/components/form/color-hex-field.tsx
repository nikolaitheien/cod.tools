import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type ColorHexFieldProps = {
  label?: string
  placeholder?: string
  swatches?: string[]
}

const HEX_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

export const ColorHexField = ({
  label = 'Color',
  placeholder = '#AABBCC',
  swatches,
}: ColorHexFieldProps) => {
  const field = useFieldContext<string>()

  const colorInputValue =
    typeof field.state.value === 'string' && HEX_RE.test(field.state.value)
      ? normalizeTo6(field.state.value)
      : '#000000'

  return (
    <div className='space-y-2'>
      <div className='space-y-1'>
        <Label htmlFor={field.name}>{label}</Label>
        <div className='flex items-center gap-2'>
          <Input
            id={field.name}
            value={field.state.value ?? ''}
            placeholder={placeholder}
            spellCheck={false}
            inputMode='text'
            onChange={(e) => {
              const raw = e.target.value.toUpperCase()
              const next = raw.replace(/[^#0-9A-F]/g, '')
              field.handleChange(next)
            }}
            onBlur={field.handleBlur}
            className='w-40'
          />

          <Input
            type='color'
            value={colorInputValue}
            onChange={(e) => field.handleChange(e.target.value.toUpperCase())}
            onBlur={field.handleBlur}
            className='h-9 w-10 p-0 cursor-pointer rounded border'
            aria-label='Pick color'
          />
        </div>

        {swatches?.length ? (
          <div className='flex flex-wrap gap-2 pt-1'>
            {swatches.map((hex) => {
              const val = normalizeTo6(hex).toUpperCase()
              const selected =
                HEX_RE.test(field.state.value ?? '') &&
                normalizeTo6(field.state.value!).toUpperCase() === val
              return (
                <button
                  key={hex}
                  type='button'
                  onClick={() => field.handleChange(val)}
                  className={`h-6 w-6 rounded border ${
                    selected ? 'ring-2 ring-offset-1 ring-primary' : ''
                  }`}
                  style={{ backgroundColor: val }}
                  aria-label={val}
                  title={val}
                />
              )
            })}
          </div>
        ) : null}
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}

function normalizeTo6(hex: string) {
  if (!HEX_RE.test(hex)) return '#000000'
  const h = hex.toUpperCase()
  if (h.length === 4) {
    return '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]
  }
  return h
}
