import { AppSidebar } from '@/components/sidebar/app-sidebar'
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Toaster } from '@/components/ui/sonner'
import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'

export const Route = createRootRouteWithContext<{ qc: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
})

function RootComponent() {
  return (
    <>
      <AppSidebar />
      <SidebarInset className='px-[clamp(15px,3vw,24px)]'>
        <header className='flex h-16 shrink-0 items-center gap-2'>
          <SidebarTrigger />
        </header>
        <main className='mx-auto w-full max-w-[min(92vw,1600px)] px-[clamp(12px,3vw,24px)] space-y-[clamp(16px,3vw,40px)]'>
          <Outlet />
          <Toaster richColors closeButton />
        </main>
        <footer className='mb-8 mt-auto text-center text-xs text-muted-foreground'>
          <p>
            © {new Date().getFullYear()} cod.tools — community project. Not
            affiliated with Call of Dragons.
          </p>
        </footer>
      </SidebarInset>
    </>
  )
}

function NotFoundComponent() {
  return (
    <div className='p-2 flex gap-2'>
      <p>404: page not found.</p>
    </div>
  )
}
