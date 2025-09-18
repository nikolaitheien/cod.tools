export type QueueType = 'universal' | 'training' | 'research' | 'building'
export type Source = 'goblin-market' | 'vip-shop'

export type Minutes = number & { readonly __brand: 'minutes' }
export type Gems = number & { readonly __brand: 'gems' }

export interface SpeedupItemInline {
  scope: QueueType // applicability
  durationMin: Minutes // canonical unit
}

export interface Price {
  currency: 'gems'
  current: Gems
}

export interface OfferMetrics {
  totalMinutes: Minutes // amount * durationMin
  minutesPerGem: number // totalMinutes / price.current
}

export interface Offer {
  source: Source
  item: SpeedupItemInline
  amount: number // how many units in the pack
  price: Price
  salePct?: number // optional, informational only
  metrics?: OfferMetrics // optional cached calcs
}
