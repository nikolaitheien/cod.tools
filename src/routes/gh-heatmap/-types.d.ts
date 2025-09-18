export type SortKeyCombined =
  | 'group-asc'
  | 'group-desc'
  | 'rank10-asc'
  | 'rank10-desc'

export type HeatmapServer = {
  number: number
  alliance?: string | null
}

export type HeatmapGroup = {
  group: number
  rank1: number
  rank10: number
  servers: HeatmapServer[]
}

export type HeatmapData = {
  name: string
  data_source: string
  data: HeatmapGroup[]
}
