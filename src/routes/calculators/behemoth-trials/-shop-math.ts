const REROLL_COSTS: number[] = [
  0, 100, 100, 200, 200, 300, 300, 400, 400, 500, 500,
]

type ItemKey =
  | 'not_legendary_medal'
  | 'legendary_medal'
  | 'legendary_lucky_medal'
  | 'legendary_titan_medal'

type Histogram = Record<'0' | '1' | '2' | '3' | '4' | '5' | '6', number>

type DataJson = {
  slotCountDistribution: Record<ItemKey, Histogram>
}

type Prices = {
  legendary_medal: number
  legendary_lucky_medal: number
  legendary_titan_medal: number
}

const PRICES: Prices = {
  legendary_medal: 25000,
  legendary_lucky_medal: 50000,
  legendary_titan_medal: 100000,
}

function sumHistogram(h: Histogram): number {
  return h['0'] + h['1'] + h['2'] + h['3'] + h['4'] + h['5'] + h['6']
}

function expectedCountFromHistogram(h: Histogram): number {
  const windows = sumHistogram(h) || 1
  const total =
    0 * h['0'] +
    1 * h['1'] +
    2 * h['2'] +
    3 * h['3'] +
    4 * h['4'] +
    5 * h['5'] +
    6 * h['6']
  return total / windows
}

export function meanCountsPerWindow(dist: DataJson['slotCountDistribution']) {
  return {
    not_legendary_medal: expectedCountFromHistogram(dist.not_legendary_medal),
    legendary_medal: expectedCountFromHistogram(dist.legendary_medal),
    legendary_lucky_medal: expectedCountFromHistogram(
      dist.legendary_lucky_medal
    ),
    legendary_titan_medal: expectedCountFromHistogram(
      dist.legendary_titan_medal
    ),
  }
}

export function totalRerollCost(rerolls: number): number {
  const r = Math.max(0, Math.min(11, rerolls))
  return REROLL_COSTS.slice(0, r).reduce((a, b) => a + b, 0)
}

export function expectedSpendPerWindow(
  mean: ReturnType<typeof meanCountsPerWindow>
): number {
  let ev = 0
  ev += mean.legendary_medal * PRICES.legendary_medal
  ev += mean.legendary_lucky_medal * PRICES.legendary_lucky_medal
  ev += mean.legendary_titan_medal * PRICES.legendary_titan_medal
  return ev
}
