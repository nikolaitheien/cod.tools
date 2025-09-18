import type { AllianceCard as KingdomCard } from '@/api/alliances'

export type Contact =
  | { type: 'discord'; handle: string; label: string }
  | { type: 'ign'; handle: string; label: string }

const SPLIT = /[,;|\n]+/

export function parseContacts(a: KingdomCard): Contact[] {
  const out: Contact[] = []
  const d = (a as any).contact_discord as string | null | undefined
  const ign = (a as any).contact_ign as string | null | undefined

  if (d) {
    for (const raw of d.split(SPLIT)) {
      const handle = raw.trim()
      if (!handle) continue
      out.push({ type: 'discord', handle, label: 'Discord' })
    }
  }
  if (ign) {
    for (const raw of ign.split(SPLIT)) {
      const handle = raw.trim()
      if (!handle) continue
      out.push({ type: 'ign', handle, label: 'In-game' })
    }
  }

  const anyContacts = (a as any).contacts
  if (Array.isArray(anyContacts)) {
    for (const c of anyContacts) {
      if (c?.handle && (c.type === 'discord' || c.type === 'ign')) {
        out.push({
          type: c.type,
          handle: String(c.handle),
          label: c.label ?? (c.type === 'discord' ? 'Discord' : 'In-game'),
        })
      }
    }
  }

  return dedupe(out)
}

function dedupe(list: Contact[]): Contact[] {
  const seen = new Set<string>()
  const out: Contact[] = []
  for (const c of list) {
    const key = `${c.type}:${c.handle.toLowerCase()}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push(c)
  }
  return out
}
