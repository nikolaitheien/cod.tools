export const titleMap = {
  name: 'Name',
  account_id: 'Account ID',
  region: 'Region',
  season: 'Season',
  kingdom: 'Kingdom',
  languages: 'Languages',
  is_rally_lead: 'Rally lead',
  troop_types: 'Troop Types',
  power: 'Power',
  killed: 'Killed',
  dead: 'Dead',
  healed: 'Healed',
  actions: 'Actions',
} as const

export function titleFor(id: string): string {
  const map: Record<string, string> = titleMap as unknown as Record<
    string,
    string
  >
  return map[id] ?? id
}

export const titleForColumn = <TData>(
  col: import('@tanstack/react-table').Column<TData, unknown>
) => titleFor(String(col.id))
