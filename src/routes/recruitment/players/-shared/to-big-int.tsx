export function toBigInt(v: unknown): bigint | null {
  try {
    if (typeof v === 'bigint') return v
    if (typeof v === 'string' && /^\d+$/.test(v)) return BigInt(v)
    return null
  } catch {
    return null
  }
}
