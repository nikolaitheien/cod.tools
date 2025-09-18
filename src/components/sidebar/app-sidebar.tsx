import { Sidebar, SidebarRail } from '@/components/ui/sidebar'
import { AppSidebarContent } from './app-sidebar-content'
import { AppSidebarFooter } from './app-sidebar-footer'
import { AppSidebarHeader } from './app-sidebar-header'

export function AppSidebar() {
  return (
    <Sidebar collapsible='offcanvas'>
      <AppSidebarHeader />
      <AppSidebarContent />
      <AppSidebarFooter />
      <SidebarRail />
    </Sidebar>
  )
}
