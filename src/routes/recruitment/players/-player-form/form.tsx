import { makeMultiCheckboxValidators } from '@/components/form/checkbox-group-field'
import { MultiSelectField } from '@/components/form/multi-select'
import {
  makeNumericValidators,
  NumericField,
} from '@/components/form/numeric-field'
import { makeSelectValidators } from '@/components/form/select-field'
import { SelectFieldLabeled } from '@/components/form/select-label'
import {
  makeTextValidators,
  TextInputField,
} from '@/components/form/text-field'
import { makeTextareaValidators } from '@/components/form/textarea-field'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Constants } from '@/database/types'
import {
  useCreateMyPlayerWithToast,
  useUpdateMyPlayerWithToast,
} from '@/hooks/use-mutation'
import { useAppForm } from '@/lib/app-form'
import { formatNumber } from '@/routes/recruitment/players/-shared/format-number'
import { formatRegion } from '@/routes/recruitment/players/-shared/format-region'
import { formatSeason } from '@/routes/recruitment/players/-shared/format-season'
import { Loader2Icon, PencilIcon, PlusIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { mapFormToInsert, mapFormToUpdate } from '../-shared/mappers'
import { playerFormOptions, type PlayerFormValues } from './opts'
import { TroopBadgesPickerField } from './troop-badges-picker'

type Mode = 'create' | 'edit'

type Props = {
  mode?: Mode
  initialValues?: Partial<PlayerFormValues>
  trigger?: React.ReactNode
  userId: string
  disabled?: boolean
}

const LANGUAGE_OPTIONS = (
  Constants.public.Enums.language as unknown as string[]
).map((x) => ({
  value: x,
  label: x,
}))
const REGIONS = Constants.public.Enums.region as unknown as string[]
const SEASONS = Constants.public.Enums.season as unknown as string[]

export function PlayerRegisterForm({
  mode = 'create',
  initialValues,
  trigger,
  userId,
  disabled,
}: Props) {
  const [open, setOpen] = useState(false)

  const createM = useCreateMyPlayerWithToast(userId)
  const updateM = useUpdateMyPlayerWithToast(userId)

  const form = useAppForm({
    ...playerFormOptions,
    defaultValues: useMemo<PlayerFormValues>(() => {
      const d = structuredClone(playerFormOptions.defaultValues)
      return { ...d, ...(initialValues ?? {}) }
    }, [initialValues]),
    onSubmit: async ({ value }) => {
      if (mode === 'create') {
        await createM.mutateAsync(mapFormToInsert(value))
      } else {
        await updateM.mutateAsync(mapFormToUpdate(value))
      }
      setOpen(false)
    },
  })

  const isEdit = mode === 'edit'

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild disabled={disabled}>
        {trigger ?? (
          <Button variant={isEdit ? 'secondary' : 'default'}>
            {isEdit ? (
              <PencilIcon className='mr-2 h-4 w-4' />
            ) : (
              <PlusIcon className='mr-2 h-4 w-4' />
            )}
            {isEdit ? 'Edit' : 'Register'}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className='sm:max-w-[760px] p-0'>
        <div className='max-h-[80vh] overflow-y-auto'>
          <Card className='border-0 shadow-none py-0'>
            <CardHeader className='px-6 pt-6'>
              <CardTitle>
                {isEdit ? 'Edit Player' : 'Register Player'}
              </CardTitle>
              <CardDescription>
                {isEdit
                  ? 'Update your recruitment entry.'
                  : 'Add yourself to the recruitment list.'}
              </CardDescription>
            </CardHeader>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
              }}
            >
              <CardContent className='grid gap-8 px-6'>
                <div>
                  <h3 className='text-sm font-medium text-muted-foreground mb-3'>
                    Account
                  </h3>
                  <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 mx-4'>
                    <form.AppField
                      name='name'
                      validators={makeTextValidators({
                        required: true,
                        maxLength: 64,
                      })}
                    >
                      {() => (
                        <TextInputField label='Name' placeholder='Borst' />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='account_id'
                      validators={makeTextValidators({
                        required: true,
                        maxLength: 32,
                      })}
                    >
                      {() => (
                        <TextInputField
                          label='Account ID'
                          placeholder='12651098'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='season'
                      validators={makeSelectValidators({ required: true })}
                    >
                      {() => (
                        <SelectFieldLabeled
                          label='Season'
                          options={SEASONS}
                          formatLabel={(s) => formatSeason(s as any)}
                          placeholder='Select a season…'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='kingdom'
                      validators={makeNumericValidators({
                        required: true,
                        variant: 'int4',
                      })}
                    >
                      {() => (
                        <NumericField
                          label='Kingdom'
                          placeholder='5'
                          variant='int4'
                        />
                      )}
                    </form.AppField>
                  </div>
                </div>

                <div>
                  <h3 className='text-sm font-medium text-muted-foreground mb-3'>
                    Player
                  </h3>
                  <div className='space-y-4 mx-4'>
                    <form.AppField
                      name='region'
                      validators={makeSelectValidators({ required: true })}
                    >
                      {() => (
                        <SelectFieldLabeled
                          label='Region'
                          options={REGIONS}
                          formatLabel={(r) => formatRegion(r as any)}
                          placeholder='Select a region…'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='languages'
                      validators={makeMultiCheckboxValidators({
                        requireOne: true,
                      })}
                    >
                      {() => (
                        <MultiSelectField
                          label='Languages'
                          options={LANGUAGE_OPTIONS}
                          placeholder='Select languages…'
                        />
                      )}
                    </form.AppField>
                  </div>
                </div>

                <div>
                  <h3 className='text-sm font-medium text-muted-foreground mb-3'>
                    Statistics
                  </h3>
                  <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 mx-4'>
                    <form.AppField
                      name='power'
                      validators={makeNumericValidators({
                        required: true,
                        variant: 'int8',
                      })}
                    >
                      {() => (
                        <NumericField
                          label='Power'
                          placeholder={formatNumber(12_345_678)}
                          variant='int8'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='killed'
                      validators={makeNumericValidators({
                        required: true,
                        variant: 'int8',
                      })}
                    >
                      {() => (
                        <NumericField
                          label='Killed'
                          placeholder={formatNumber(150_000_000)}
                          variant='int8'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='dead'
                      validators={makeNumericValidators({
                        required: true,
                        variant: 'int8',
                      })}
                    >
                      {() => (
                        <NumericField
                          label='Dead'
                          placeholder={formatNumber(750_000)}
                          variant='int8'
                        />
                      )}
                    </form.AppField>

                    <form.AppField
                      name='healed'
                      validators={makeNumericValidators({
                        required: true,
                        variant: 'int8',
                      })}
                    >
                      {() => (
                        <NumericField
                          label='Healed'
                          placeholder={formatNumber(125_000_000)}
                          variant='int8'
                        />
                      )}
                    </form.AppField>
                  </div>
                </div>

                <div>
                  <h3 className='text-sm font-medium text-muted-foreground mb-3'>
                    Build
                  </h3>
                  <div className='grid gap-6 sm:grid-cols-2 mx-4'>
                    <form.AppField name='troop_types'>
                      {() => <TroopBadgesPickerField />}
                    </form.AppField>

                    <form.AppField name='is_rally_lead'>
                      {(field) => <field.CheckboxField label='Rally Lead' />}
                    </form.AppField>
                  </div>
                </div>

                <div>
                  <h3 className='text-sm font-medium text-muted-foreground mb-3'>
                    Description
                  </h3>
                  <div className='mx-4'>
                    <form.AppField
                      name='description'
                      validators={makeTextareaValidators({ maxLength: 2000 })}
                    >
                      {(field) => (
                        <field.TextareaField
                          label='Description'
                          placeholder='Tell alliances about you…'
                        />
                      )}
                    </form.AppField>
                  </div>
                </div>
              </CardContent>

              <CardFooter className='sticky bottom-0 mt-6 flex justify-between gap-2 border-t bg-background px-6 py-4'>
                <div className='text-xs text-muted-foreground'>
                  {isEdit ? 'Editing existing entry' : 'Creating new entry'}
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    type='button'
                    variant='outline'
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <form.Subscribe
                    selector={(s) => [s.canSubmit, s.isSubmitting] as const}
                  >
                    {([canSubmit, isSubmitting]) => (
                      <Button
                        type='submit'
                        disabled={!canSubmit || isSubmitting}
                      >
                        {isSubmitting && (
                          <Loader2Icon className='mr-2 h-4 w-4 animate-spin' />
                        )}
                        {isEdit ? 'Save changes' : 'Register'}
                      </Button>
                    )}
                  </form.Subscribe>
                </div>
              </CardFooter>
            </form>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
