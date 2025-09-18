import { useAppForm } from '@/components/form'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useUpdateKingdom } from '@/queries/kingdoms'
import type { Tables } from '@/types/supabase'
import { AlertDialogDescription } from '@radix-ui/react-alert-dialog'
import { Lock, Unlock } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { z } from 'zod'

const AllianceIdentitySchema = z.object({
  alliance_tag: z
    .string()
    .trim()
    .min(1, 'Tag is required')
    .max(4, 'Max 4 chars'),
  alliance_name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(80, 'Max 80 chars'),
})

type Props = {
  kingdom: Tables<'kingdoms'>
}

export function AllianceIdentityForm({ kingdom }: Props) {
  const { mutateAsync: updateKingdom, isPending } = useUpdateKingdom(
    kingdom.kingdom
  )
  const [locked, setLocked] = useState(true)

  const form = useAppForm({
    defaultValues: {
      alliance_tag: kingdom.alliance_tag ?? '',
      alliance_name: kingdom.alliance_name ?? '',
    },
    validators: { onChange: AllianceIdentitySchema },
    onSubmit: async ({ value }) => {
      try {
        await updateKingdom({
          alliance_tag: value.alliance_tag,
          alliance_name: value.alliance_name,
        })
        toast.success('Alliance identity updated.')
        form.reset(value)
        setLocked(true)
      } catch (err: any) {
        toast.error(err?.message ?? 'Failed to update.')
      }
    },
  })

  return (
    <Card>
      <CardHeader className='relative'>
        <CardTitle className='pr-10'>Alliance identity</CardTitle>

        <div className='absolute right-4 top-0'>
          {locked ? (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant='outline'
                  size='icon'
                  aria-label='Unlock to edit'
                >
                  <Unlock className='h-4 w-4' />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Unlock editing?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure that you want to make changes to your alliance
                    tag or alliance name?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => setLocked(false)}>
                    Unlock
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          ) : (
            <Button
              variant='secondary'
              size='icon'
              aria-label='Lock form'
              onClick={() => setLocked(true)}
            >
              <Lock className='h-4 w-4' />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
          className='space-y-5'
        >
          <form.AppField
            name='alliance_tag'
            children={(field) => (
              <field.TextField
                label='Alliance Tag'
                disabled={locked || isPending}
                maxLength={4}
              />
            )}
          />

          <form.AppField
            name='alliance_name'
            children={(field) => (
              <field.TextField
                label='Alliance Name'
                disabled={locked || isPending}
                maxLength={80}
              />
            )}
          />

          <form.AppForm>
            <form.SubmitButton disabled={locked || isPending}>
              Save changes
            </form.SubmitButton>
          </form.AppForm>
        </form>
      </CardContent>
    </Card>
  )
}
