import { getKingdomLogoPublicUrl } from '@/api/kingdoms'
import { ICON_MAP } from '@/assets/kingdom-icons'
import { useAppForm } from '@/components/form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { preprocessLogoToWebP } from '@/lib/image-preprocess'
import { useUpdateKingdom, useUploadLogo } from '@/queries/kingdoms'
import { KingdomLogoFormSchema } from '@/schemas/kingdoms'
import type { Tables } from '@/types/supabase'
import { useStore } from '@tanstack/react-form'
import { useMemo } from 'react'
import { toast } from 'sonner'

type Props = {
  kingdom: Tables<'kingdoms'>
}

export function KingdomLogoForm({ kingdom }: Props) {
  const { mutateAsync: uploadLogo, isPending: uploading } = useUploadLogo(
    kingdom.kingdom
  )
  const { mutateAsync: updateLogo, isPending: saving } = useUpdateKingdom(
    kingdom.kingdom
  )

  const uploadedUrl = useMemo(
    () => getKingdomLogoPublicUrl(kingdom.kingdom),
    [kingdom.kingdom]
  )

  const form = useAppForm({
    defaultValues: {
      logo_source: (kingdom.logo_source ?? 'icon') as 'icon' | 'uploaded',
      icon_key: (kingdom.icon_key ?? null) as string | null,
      logo_file: null as File | null,
    },
    validators: { onChange: KingdomLogoFormSchema },
    onSubmit: async ({ value }) => {
      try {
        if (value.logo_source === 'uploaded') {
          if (value.logo_file) {
            const prepped = await preprocessLogoToWebP(value.logo_file)
            await uploadLogo(prepped)
          }
          await updateLogo({ logo_source: 'uploaded', icon_key: null })
          form.reset({
            logo_source: 'uploaded',
            icon_key: null,
            logo_file: null,
          })
          toast.success('Logo updated (uploaded).')
        } else {
          await updateLogo({ logo_source: 'icon', icon_key: value.icon_key! })
          form.reset({
            logo_source: 'icon',
            icon_key: value.icon_key!,
            logo_file: null,
          })
          toast.success('Logo updated (icon).')
        }
      } catch (e: any) {
        toast.error(e?.message ?? 'Failed to update logo.')
      }
    },
  })

  const logoSource = useStore(form.store, (s) => s.values.logo_source)

  return (
    <Card>
      <CardHeader>
        <CardTitle className='pr-10'>Kingdom logo</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
          className='space-y-5'
        >
          <form.AppField name='logo_source'>
            {(field) => (
              <field.ImageOrIconField
                icons={ICON_MAP}
                uploadedUrl={uploadedUrl}
                disabled={saving || uploading}
              />
            )}
          </form.AppField>

          <div className='hidden'>
            <form.AppField name='icon_key'>
              {(f) => <input aria-hidden defaultValue={f.state.value ?? ''} />}
            </form.AppField>
            <form.AppField name='logo_file'>
              {(f) => <input aria-hidden />}
            </form.AppField>
          </div>

          <form.AppForm>
            <form.SubmitButton disabled={saving || uploading}>
              {logoSource === 'uploaded'
                ? uploading
                  ? 'Uploading…'
                  : 'Save & Upload'
                : 'Save logo settings'}
            </form.SubmitButton>
          </form.AppForm>
        </form>
      </CardContent>
    </Card>
  )
}
