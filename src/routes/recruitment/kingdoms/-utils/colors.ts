import type { AllianceCard as KingdomCard } from '@/api/alliances'

export function isValidHex(s?: string | null): s is string {
  return !!s && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(s)
}

export function hexToRgba(hex: string, alpha: number) {
  let r = 0,
    g = 0,
    b = 0
  const h = hex.replace('#', '')
  if (h.length === 3) {
    r = parseInt(h[0] + h[0], 16)
    g = parseInt(h[1] + h[1], 16)
    b = parseInt(h[2] + h[2], 16)
  } else if (h.length === 6) {
    r = parseInt(h.slice(0, 2), 16)
    g = parseInt(h.slice(2, 4), 16)
    b = parseInt(h.slice(4, 6), 16)
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function computeAccent(k: KingdomCard) {
  const colorHex = (k as any).color_hex as string | undefined
  if (isValidHex(colorHex)) {
    const hex = colorHex!
    const glow = hexToRgba(hex, 0.85)
    return { title: hex, border: hex, glow }
  }
  const seed = hash(`${(k as any).name ?? (k as any).alliance}#${k.kingdom}`)
  const hue = seed % 360
  const hsl = (h: number, s: number, l: number, a = 1) =>
    `hsla(${h} ${s}% ${l}% / ${a})`
  return {
    title: hsl(hue, 72, 40),
    border: hsl(hue, 65, 55),
    glow: hsl(hue, 90, 60, 0.9),
  }
}

export function hash(s: string) {
  let h = 2166136261 >>> 0
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
