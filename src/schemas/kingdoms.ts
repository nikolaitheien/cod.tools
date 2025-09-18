import { ICON_KEYS } from '@/assets/kingdom-icons'
import { z } from 'zod'

/* Kingdom Logo */
const KingdomLogoBase = z.object({
  logo_source: z.enum(['icon', 'uploaded']),
  icon_key: z.string().nullable(),
})

export const KingdomLogoSchema = KingdomLogoBase.superRefine((v, ctx) => {
  if (v.logo_source === 'icon') {
    if (!v.icon_key) {
      ctx.addIssue({
        code: 'custom',
        path: ['icon_key'],
        message: 'Select an icon',
      })
    } else if (!ICON_KEYS.includes(v.icon_key)) {
      ctx.addIssue({
        code: 'custom',
        path: ['icon_key'],
        message: 'Invalid icon',
      })
    }
  }
})

export const KingdomLogoFormSchema = KingdomLogoBase.extend({
  logo_file: z.instanceof(File).nullable(),
}).superRefine((v, ctx) => {
  if (v.logo_source === 'icon') {
    if (!v.icon_key) {
      ctx.addIssue({
        code: 'custom',
        path: ['icon_key'],
        message: 'Select an icon',
      })
    } else if (!ICON_KEYS.includes(v.icon_key)) {
      ctx.addIssue({
        code: 'custom',
        path: ['icon_key'],
        message: 'Invalid icon',
      })
    }
  }
})
