import type { Database } from '@/database/types'
import { formOptions } from '@tanstack/react-form'

type Db = Database['public']
export type Lang = Db['Enums']['language']
export type Region = Db['Enums']['region']
export type Season = Db['Enums']['season']
export type TroopType = Db['Enums']['troop_type']

export type PlayerFormValues = {
  account_id: string
  name: string
  description: string
  languages: Lang[]
  region: Region | ''
  season: Season | ''
  troop_types: TroopType[]
  is_rally_lead: boolean
  kingdom: string
  power: string
  merits: string
  killed: string
  dead: string
  healed: string
}

export const playerFormOptions = formOptions({
  defaultValues: {
    account_id: '',
    name: '',
    description: '',
    languages: [],
    region: '',
    season: '',
    troop_types: [],
    is_rally_lead: false,
    kingdom: '',
    power: '',
    merits: '',
    killed: '',
    dead: '',
    healed: '',
  } satisfies PlayerFormValues,
})
