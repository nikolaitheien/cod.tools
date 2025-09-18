const banners = import.meta.glob('./*-banner.avif', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const thumbs = import.meta.glob('./*-banner-thumb.avif', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function hasBanner(date: string): boolean {
  return Boolean(banners[`./${date}-banner.avif`])
}

export function getBannerUrl(date: string): string | undefined {
  return banners[`./${date}-banner.avif`]
}

export function getBannerThumbUrl(date: string): string | undefined {
  return thumbs[`./${date}-banner-thumb.avif`]
}
