export function FullscreenSpinner() {
  return (
    <div className='fixed inset-0 z-[1000] grid place-items-center bg-background/60 backdrop-blur-sm'>
      <div className='h-10 w-10 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent' />
      <span className='sr-only'>Loading…</span>
    </div>
  )
}
