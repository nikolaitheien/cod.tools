import { z } from 'zod'

export const KrpSchema = z.object({
  short_description: z.string().max(280).nullable().optional(),
  description_md: z.string().max(10_000).nullable().optional(),
  power: z.number().int().nonnegative().optional(),
  power_requirement: z.number().int().nonnegative().nullable().optional(),
  season: z.string().nullable().optional(),
  troop_types: z.array(z.string()).nullable().optional(),
  contact_ign: z.string().max(80).nullable().optional(),
})
