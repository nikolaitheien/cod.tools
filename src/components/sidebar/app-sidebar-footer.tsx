import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SidebarFooter } from '@/components/ui/sidebar'
import { useAuth } from '@/hooks/use-auth'
import { getInitials } from '@/lib/get-initials'
import { supabase } from '@/lib/supabase'
import { Link } from '@tanstack/react-router'
import { ChevronsUpDown, LogOut } from 'lucide-react'

export function AppSidebarFooter() {
  const { user } = useAuth()

  const redirect =
    typeof window !== 'undefined'
      ? window.location.pathname + window.location.search
      : '/'

  if (!user) {
    return (
      <SidebarFooter className='py-5'>
        <div className='w-6/7 m-auto grid grid-cols-1 gap-3'>
          <Button asChild variant='outline'>
            <Link to='/sign-in' preload='intent'>
              Sign in
            </Link>
          </Button>
          <Button asChild variant='outline'>
            <Link to='/sign-up' search={{ redirect }}>
              Sign up
            </Link>
          </Button>
        </div>
      </SidebarFooter>
    )
  }

  const displayName = user.user_metadata?.display_name as string | undefined
  const email = user.email ?? undefined
  const avatarUrl =
    (user.user_metadata?.avatar_url as string | undefined) ??
    (user.user_metadata?.picture as string | undefined) ??
    null
  const initials = getInitials(displayName, email)

  return (
    <SidebarFooter className='py-5'>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='ghost'
            className='w-full justify-start gap-2 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
            aria-label='Open user menu'
          >
            <Avatar className='h-8 w-8 rounded-lg'>
              {avatarUrl ? (
                <AvatarImage
                  src={avatarUrl}
                  alt={displayName ?? email ?? 'User'}
                />
              ) : null}
              <AvatarFallback className='rounded-lg'>{initials}</AvatarFallback>
            </Avatar>
            <span className='truncate font-medium'>{displayName ?? email}</span>
            <ChevronsUpDown className='ml-auto size-4' />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className='w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg'
          align='end'
          sideOffset={4}
        >
          <DropdownMenuLabel className='p-0 font-normal'>
            <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
              <Avatar className='h-8 w-8 rounded-lg'>
                {avatarUrl ? (
                  <AvatarImage
                    src={avatarUrl}
                    alt={displayName ?? email ?? 'User'}
                  />
                ) : null}
                <AvatarFallback className='rounded-lg'>
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className='grid flex-1 text-left text-sm leading-tight'>
                <span className='truncate font-medium'>
                  {displayName ?? email}
                </span>
                <span className='truncate text-xs'>{email}</span>
              </div>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={async () => {
              await supabase.auth.signOut()
            }}
          >
            <LogOut />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarFooter>
  )
}
