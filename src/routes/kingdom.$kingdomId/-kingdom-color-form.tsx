import { useAppForm } from '@/components/form'
import { ColorHexField } from '@/components/form/color-hex-field'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useUpdateKingdom } from '@/queries/kingdoms'
import type { Tables } from '@/types/supabase'
import { toast } from 'sonner'
import { z } from 'zod'

type Props = {
  kingdom: Tables<'kingdoms'>
}

const HEX_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

const KingdomColorFormSchema = z.object({
  color_hex: z
    .string()
    .trim()
    .refine((v) => HEX_RE.test(v), 'Enter a valid hex like #AABBCC'),
})

export function KingdomColorForm({ kingdom }: Props) {
  const { mutateAsync: updateKingdom, isPending } = useUpdateKingdom(
    kingdom.kingdom
  )

  const form = useAppForm({
    defaultValues: {
      color_hex: kingdom.color_hex ?? '#FFFFFF',
    },
    validators: { onChange: KingdomColorFormSchema },
    onSubmit: async ({ value }) => {
      const next = normalizeTo6(value.color_hex)
      try {
        await updateKingdom({ color_hex: next })
        toast.success('Alliance color updated.')
        form.reset({ color_hex: next })
      } catch (err: any) {
        toast.error(err?.message ?? 'Failed to update alliance color.')
      }
    },
  })

  return (
    <Card>
      <CardHeader className='relative'>
        <CardTitle className='pr-10'>Alliance color</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
          className='space-y-5'
        >
          <form.AppField name='color_hex'>
            {() => (
              <ColorHexField label='Alliance Color' placeholder='#AABBCC' />
            )}
          </form.AppField>

          <form.AppForm>
            <form.SubmitButton disabled={isPending}>
              Save color
            </form.SubmitButton>
          </form.AppForm>
        </form>
      </CardContent>
    </Card>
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
