import type { HeatmapGroup, SortKeyCombined } from './-types'

export function normalizeTag(tag?: string | null): string {
  if (!tag) return ''
  return tag
    .replace(/\[|\]/g, ' ') // drop brackets
    .replace(/\s+/g, ' ') // collapse spaces
    .trim()
    .toUpperCase()
}

export function groupAllianceTags(g: HeatmapGroup): string[] {
  const set = new Set<string>()
  for (const s of g.servers) {
    const n = normalizeTag(s.alliance)
    if (n) set.add(n)
  }
  return [...set]
}

/** "Includes" matching: any tag that contains the query substring */
export function hasAllianceIncludes(g: HeatmapGroup, q: string): boolean {
  const needle = normalizeTag(q)
  if (!needle) return false
  const tags = groupAllianceTags(g)
  // e.g., query "abc" matches "ABC", "[ABC]", "ABC DEF", "ZZZ ABC"
  return tags.some((t) => t.includes(needle))
}

export const SORT_OPTIONS: Array<{ key: SortKeyCombined; label: string }> = [
  { key: 'group-asc', label: 'Group ↑' },
  { key: 'group-desc', label: 'Group ↓' },
  { key: 'rank10-asc', label: 'Rank10 ↑' },
  { key: 'rank10-desc', label: 'Rank10 ↓' },
]

export function labelForSort(key: SortKeyCombined): string {
  return SORT_OPTIONS.find((o) => o.key === key)?.label ?? 'Sort'
}
