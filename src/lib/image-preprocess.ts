export async function preprocessLogoToWebP(file: File): Promise<File> {
  // TODO: real resize/compress. For now, pass-through and just rename mime if needed.
  if (file.type === 'image/webp') return file
  // You can optionally reject non-image here.
  return file
}
