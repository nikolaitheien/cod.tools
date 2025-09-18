export function formatPower(n: number): string {
  if (n >= 1_000_000_000) {
    const billions = n / 1_000_000_000
    const s = Math.round(billions * 10) / 10
    return `${Number.isInteger(s) ? s.toFixed(0) : s.toFixed(1)}b`
  }
  return Intl.NumberFormat(undefined, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n)
}

export function sanitizePreview(md: string): string {
  return md
    .replace(/`{1,3}[^`]*`{1,3}/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/^\s{0,3}[-*+]\s+/gm, '')
    .replace(/#{1,6}\s+/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
}

export function trimListWithOverflow<T>(arr: T[], max: number) {
  const visible = arr.slice(0, Math.max(0, max))
  const overflow = Math.max(0, arr.length - visible.length)
  return { visible, overflow }
}
