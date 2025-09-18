const icons = import.meta.glob('./*-icon.avif', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function hasIcon(date: string): boolean {
  return Boolean(icons[`./${date}-icon.avif`])
}

export function getIconUrl(date: string): string | undefined {
  return icons[`./${date}-icon.avif`]
}
