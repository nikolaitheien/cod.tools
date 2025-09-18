import { useFieldContext } from '@/components/form'
import { FieldErrors } from '@/components/form/field-errors'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { useStore } from '@tanstack/react-form'
import { AppWindow, Check, Image as ImageIcon, Plus } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

export type ImageOrIconFieldProps = {
  label?: string
  icons: Record<string, string>
  uploadedUrl?: string
  iconKeyFieldName?: string
  fileFieldName?: string
  disabled?: boolean
}

export const ImageOrIconField = ({
  label,
  icons,
  uploadedUrl,
  iconKeyFieldName = 'icon_key',
  fileFieldName = 'logo_file',
  disabled,
}: ImageOrIconFieldProps) => {
  const field = useFieldContext<'icon' | 'uploaded'>()

  // Use the form API available from the field (this is a fieldComponent, not a formComponent)
  const formApi = field.form
  const values = useStore(formApi.store, (s) => s.values)

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [localPreview, setLocalPreview] = useState<string | null>(null)

  // Current selection syntheses
  const source = field.state.value
  const selectedIconKey = values?.[iconKeyFieldName] as string | null

  // Decide what to show in the upload bubble (local preview first, then server url)
  const uploadPreview = useMemo(() => {
    if (localPreview) return localPreview
    if (source === 'uploaded' && uploadedUrl) return uploadedUrl
    return null
  }, [localPreview, source, uploadedUrl])

  // Cleanup object URLs
  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview)
    }
  }, [localPreview])

  // helper to allow dynamic field names without changing generics.
  const setFieldValue = formApi.setFieldValue as unknown as (
    name: string,
    value: unknown
  ) => void

  function selectUploaded() {
    if (disabled) return
    field.handleChange('uploaded')
    // clear icon if switching
    setFieldValue(iconKeyFieldName, null)
    // trigger file dialog
    fileInputRef.current?.click()
  }

  function onFilePicked(file: File | null) {
    // Save file to form and create preview
    setFieldValue(fileFieldName, file)
    if (file) {
      const url = URL.createObjectURL(file)
      setLocalPreview((old) => {
        if (old) URL.revokeObjectURL(old)
        return url
      })
      // Ensure source reflects choice
      field.handleChange('uploaded')
    } else {
      setLocalPreview((old) => {
        if (old) URL.revokeObjectURL(old)
        return null
      })
    }
    // blur to trigger validation
    field.handleBlur()
  }

  function selectIcon(key: string) {
    if (disabled) return
    // Clear file state
    setFieldValue(fileFieldName, null)
    setLocalPreview((old) => {
      if (old) URL.revokeObjectURL(old)
      return null
    })
    // Set icon
    setFieldValue(iconKeyFieldName, key)
    field.handleChange('icon')
    field.handleBlur()
  }

  const IconCircle = (
    <Popover>
      <PopoverTrigger asChild>
        <div className='relative inline-block'>
          <button
            type='button'
            disabled={disabled}
            className={cn(
              'relative h-24 w-24 rounded-full border bg-muted/40 overflow-hidden grid place-items-center',
              'hover:bg-accent transition focus:outline-none',
              source === 'icon' && 'ring-2 ring-primary ring-offset-2'
            )}
            aria-label='Choose an app icon'
          >
            {selectedIconKey ? (
              <img
                src={icons[selectedIconKey]}
                alt={selectedIconKey}
                className='h-16 w-16 object-contain'
              />
            ) : (
              <AppWindow className='h-10 w-10 opacity-70' />
            )}
          </button>

          {source === 'icon' && (
            <div
              className='pointer-events-none absolute -top-1 -right-1 z-30 rounded-full bg-primary p-1 text-primary-foreground shadow ring-2 ring-background'
              aria-hidden
            >
              <Check className='h-3.5 w-3.5' />
            </div>
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent align='center' side='top' className='w-80 p-3'>
        <ScrollArea className='h-64 w-full'>
          <div className='grid grid-cols-5 gap-2'>
            {Object.entries(icons).map(([key, url]) => (
              <button
                key={key}
                type='button'
                onClick={() => selectIcon(key)}
                className={cn(
                  'rounded-full p-2 border hover:bg-accent transition',
                  selectedIconKey === key && 'ring-2 ring-primary ring-offset-2'
                )}
                aria-label={key}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={key} className='h-10 w-10 object-contain' />
              </button>
            ))}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )

  const UploadCircle = (
    <div className='relative inline-block'>
      <button
        type='button'
        onClick={selectUploaded}
        disabled={disabled}
        className={cn(
          'relative h-24 w-24 rounded-full border bg-muted/40 overflow-hidden grid place-items-center',
          'hover:bg-accent transition focus:outline-none',
          source === 'uploaded' && 'ring-2 ring-primary ring-offset-2'
        )}
        aria-label='Upload a custom logo'
      >
        {uploadPreview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={uploadPreview}
            alt='Uploaded preview'
            className='h-full w-full object-cover'
          />
        ) : (
          <Plus className='h-10 w-10 opacity-70' />
        )}
        {/* hidden file input */}
        <input
          ref={fileInputRef}
          type='file'
          accept='image/*'
          className='hidden'
          onChange={(e) => onFilePicked((e.target.files?.[0] as File) ?? null)}
          onBlur={field.handleBlur}
        />
      </button>

      {source === 'uploaded' && (
        <div
          className='pointer-events-none absolute -top-1 -right-1 z-30 rounded-full bg-primary p-1 text-primary-foreground shadow ring-2 ring-background'
          aria-hidden
        >
          <Check className='h-3.5 w-3.5' />
        </div>
      )}
    </div>
  )

  return (
    <div className='space-y-2'>
      <div className='space-y-2'>
        <Label>{label}</Label>
        <div className='flex items-center gap-6'>
          <div className='flex flex-col items-center gap-2'>
            {UploadCircle}
            <div className='flex items-center gap-1 text-xs text-muted-foreground'>
              <ImageIcon className='h-3.5 w-3.5' /> Custom image
            </div>
          </div>

          <div className='text-muted-foreground'>or</div>

          <div className='flex flex-col items-center gap-2'>
            {IconCircle}
            <div className='flex items-center gap-1 text-xs text-muted-foreground'>
              <AppWindow className='h-3.5 w-3.5' /> App icon
            </div>
          </div>
        </div>

        <div className='pt-1 text-xs text-muted-foreground'>
          Square looks best. ≥512×512 recommended.
        </div>
      </div>

      <FieldErrors meta={field.state.meta} />
    </div>
  )
}
