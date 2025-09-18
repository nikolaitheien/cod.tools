import type { InsertPlayer, PlayerRow, UpdatePlayer } from '@/database/players'
import type { PlayerFormValues } from '@/routes/recruitment/players/-player-form/opts'

// Convert DB row -> form values (strings for numerics, '' for nullable text)
export function toFormValues(row: PlayerRow): PlayerFormValues {
  return {
    account_id: row.account_id ?? '',
    name: row.name ?? '',
    description: row.description ?? '',
    languages: row.languages ?? [],
    region: row.region ?? '',
    season: row.season ?? '',
    troop_types: row.troop_types ?? [],
    is_rally_lead: !!row.is_rally_lead,

    // numeric -> string (DB Row numerics are non-nullable in your schema)
    kingdom: String(row.kingdom ?? 0),
    power: String(row.power ?? 0),
    merits: String(row.merits ?? 0),
    killed: String(row.killed ?? 0),
    dead: String(row.dead ?? 0),
    healed: String(row.healed ?? 0),
  }
}

// Helpers for form -> DB mapping
const toIntRequired = (v: string) => (v?.trim() ? parseInt(v, 10) : 0)
// Insert/Update allow these to be omitted; use undefined for “empty”
const toIntOptional = (v: string) => (v?.trim() ? parseInt(v, 10) : undefined)

// Convert form values -> Insert payload (without server-managed/user_id fields)
export function mapFormToInsert(
  values: PlayerFormValues
): Omit<InsertPlayer, 'user_id' | 'id' | 'created_at' | 'updated_at'> {
  return {
    account_id: values.account_id.trim(),
    name: values.name.trim(),
    description: values.description?.trim() || null,
    languages: values.languages,
    region: values.region as InsertPlayer['region'],
    season: values.season as InsertPlayer['season'],
    troop_types: values.troop_types,
    is_rally_lead: !!values.is_rally_lead,

    // numbers (per your Supabase types)
    kingdom: toIntRequired(values.kingdom), // required number
    power: toIntOptional(values.power),
    merits: toIntOptional(values.merits),
    killed: toIntOptional(values.killed),
    dead: toIntOptional(values.dead),
    healed: toIntOptional(values.healed),
  }
}

// Convert form values -> Update payload (same shape, all optional in Update)
export function mapFormToUpdate(
  values: PlayerFormValues
): Omit<UpdatePlayer, 'user_id' | 'id' | 'created_at' | 'updated_at'> {
  return {
    account_id: values.account_id.trim(),
    name: values.name.trim(),
    description: values.description?.trim() || null,
    languages: values.languages,
    region: values.region as UpdatePlayer['region'],
    season: values.season as UpdatePlayer['season'],
    troop_types: values.troop_types,
    is_rally_lead: !!values.is_rally_lead,

    kingdom: toIntRequired(values.kingdom),
    power: toIntOptional(values.power),
    merits: toIntOptional(values.merits),
    killed: toIntOptional(values.killed),
    dead: toIntOptional(values.dead),
    healed: toIntOptional(values.healed),
  }
}
