import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'
import { useOfficer } from '@/queries/officers'
import { Link } from '@tanstack/react-router'
import {
  CalculatorIcon,
  ChevronRightIcon,
  CrownIcon,
  HouseIcon,
  LayoutDashboardIcon,
  MegaphoneIcon,
  TrophyIcon,
  UsersIcon,
} from 'lucide-react'

export function AppSidebarContent() {
  const { data: officer } = useOfficer()

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarMenu className='gap-1'>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link
                to='/'
                preload='intent'
                activeOptions={{ exact: true }}
                activeProps={{ 'data-active': 'true' }}
              >
                <HouseIcon />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <Collapsible asChild defaultOpen>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className='group'>
                  <MegaphoneIcon />
                  <span>Recruitment</span>
                  <ChevronRightIcon className='ml-auto transition-transform group-data-[state=open]:rotate-90' />
                </SidebarMenuButton>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <SidebarMenuSub className='border-foreground/25'>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/recruitment/players'
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <UsersIcon />
                        <span>Players</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/recruitment/kingdoms'
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <CrownIcon />
                        <span>Kingdoms</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>

          <Collapsible asChild defaultOpen>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className='group'>
                  <CalculatorIcon />
                  <span>Calculators</span>
                  <ChevronRightIcon className='ml-auto transition-transform group-data-[state=open]:rotate-90' />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              {/* <CollapsibleContent>
                <SidebarMenuSub className='border-foreground/25'>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/calculators/goblin-market'
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <StoreIcon />
                        <span>Goblin Market</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent> */}
            </SidebarMenuItem>
          </Collapsible>

          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link
                to='/gh-heatmap'
                preload='intent'
                activeOptions={{ exact: true }}
                activeProps={{ 'data-active': 'true' }}
              >
                <TrophyIcon />
                <span>GH Heatmap</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {/* 
          <Collapsible asChild defaultOpen>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className='group'>
                  <MapIcon />
                  <span>GH Heatmap</span>
                  <ChevronRightIcon className='ml-auto transition-transform group-data-[state=open]:rotate-90' />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub className='border-foreground/25'>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/gh-heatmap'
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <MapIcon className='h-4 w-4' />
                        <span>Overview</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/gh-heatmap/$date'
                        params={{ date: '2025-07' }}
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <img src='/cod/infantry.svg' width={18} height={18} />
                        <span>Infantry (DEF)</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/gh-heatmap/$date'
                        params={{ date: '2025-04' }}
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <img src='/cod/cavalry.svg' width={18} height={18} />
                        <span>Cavalry (HP)</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link
                        to='/gh-heatmap/$date'
                        params={{ date: '2024-12' }}
                        preload='intent'
                        activeProps={{ 'data-active': 'true' }}
                      >
                        <img src='/cod/marksman.svg' width={18} height={18} />
                        <span>Marksman (ATK)</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible> */}
        </SidebarMenu>
      </SidebarGroup>

      {officer && (
        <SidebarGroup>
          <SidebarGroupLabel className='flex justify-between'>
            [{officer.kingdoms.alliance_tag}] {officer.kingdoms.alliance_name}
          </SidebarGroupLabel>
          <SidebarMenu className='gap-1'>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link
                  to='/kingdom/$kingdomId/manage'
                  params={{ kingdomId: officer.kingdom }}
                  preload='intent'
                  activeOptions={{ exact: true }}
                  activeProps={{ 'data-active': 'true' }}
                >
                  <LayoutDashboardIcon />
                  <span>Manage</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      )}
    </SidebarContent>
  )
}
