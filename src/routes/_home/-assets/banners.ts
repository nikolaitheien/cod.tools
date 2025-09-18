export const banners = import.meta.glob('./*.avif', {
  as: 'url',
  eager: true,
}) as Record<string, string>

export const banner = (name: string) => banners[`./${name}.avif`]
