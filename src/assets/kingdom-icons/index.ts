const files = import.meta.glob('./*.svg', { eager: true, as: 'url' }) as Record<
  string,
  string
>

export const ICON_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => {
    const key = path.replace('./', '').replace('.svg', '')
    return [key, url]
  })
)

export const ICON_KEYS = Object.keys(ICON_MAP) as readonly string[]
