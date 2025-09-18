import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Link } from '@tanstack/react-router'

export function AppSidebarHeader() {
  return (
    <SidebarHeader className='my-5'>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size='lg' asChild>
            <Link to='/'>
              <img
                src='/logo_full.svg'
                alt='cod.tools logo'
                draggable={false}
                className='w-3/4 m-auto my-4'
              />
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  )
}
