import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className='min-h-svh w-full'>
      <Link
        to='/'
        className='fixed top-9 left-10 inline-flex items-center'
        aria-label='Home'
      >
        <img
          src='/logo_full.svg'
          alt='Logo'
          className='h-10 dark:brightness-90'
          loading='eager'
          decoding='sync'
        />
      </Link>

      <div className='px-4 py-8 flex min-h-svh items-center justify-center'>
        <div className='w-full max-w-sm'>
          <Outlet />

          <div className='mt-2 mr-4 text-right'>
            <Link
              to='/'
              className='text-sm text-muted-foreground underline underline-offset-4 hover:underline hover:text-foreground'
              aria-label='Back'
            >
              ← Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
