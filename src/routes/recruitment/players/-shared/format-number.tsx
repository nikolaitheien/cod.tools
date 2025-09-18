export function formatNumber(val: unknown) {
  if (val == null) return '—'
  if (typeof val === 'number' && Number.isFinite(val))
    return val.toLocaleString()
  const n = Number(val)
  return Number.isFinite(n) ? n.toLocaleString() : '—'
}
