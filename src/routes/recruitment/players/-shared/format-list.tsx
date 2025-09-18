export function formatList(arr: readonly string[] | string[] | undefined) {
  return arr && arr.length ? arr.join(', ') : '—'
}
