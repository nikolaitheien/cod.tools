export function getInitials(name?: string, email?: string) {
  const n = (name ?? '').trim()
  if (n) {
    const parts = n.split(/\s+/).slice(0, 2)
    const letters = parts.map((p) => p[0]?.toUpperCase()).filter(Boolean)
    if (letters.length) return letters.join('')
  }
  const e = email ?? ''
  return e[0]?.toUpperCase() ?? 'U'
}
