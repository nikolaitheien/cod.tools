import type { HeatmapData } from '../-types'

const DATE_RE = /^\d{4}-\d{2}$/
const modules = import.meta.glob('./*-data.json', {
  import: 'default',
}) as Record<string, () => Promise<HeatmapData>>

export function assertValidDate(date: string) {
  if (!DATE_RE.test(date))
    throw new Error('Invalid date format. Expected YYYY-MM.')
}

export function hasData(date: string): boolean {
  return Boolean(modules[`./${date}-data.json`])
}

export async function loadData(date: string): Promise<HeatmapData> {
  assertValidDate(date)
  const mod = modules[`./${date}-data.json`]
  if (!mod) throw new Error(`No data file for ${date}.`)
  return mod()
}
