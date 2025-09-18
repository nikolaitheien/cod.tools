import { SidebarProvider } from '@/components/ui/sidebar'
import { AuthProvider } from '@/hooks/use-auth'
import { ThemeProvider } from '@/hooks/use-theme'
import '@/index.css'
import { qc } from '@/lib/query'
import { routeTree } from '@/routeTree.gen'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import ReactDOM from 'react-dom/client'
import { FullscreenSpinner } from './components/fullscreen-spinner'

const router = createRouter({
  routeTree,
  context: { qc },
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <AuthProvider>
      <ThemeProvider>
        <QueryClientProvider client={qc}>
          <SidebarProvider>
            <RouterProvider
              router={router}
              defaultPreload='intent'
              defaultPendingComponent={() => <FullscreenSpinner />}
              defaultPendingMs={120}
              defaultPendingMinMs={300}
            />
          </SidebarProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}
