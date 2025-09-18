import { getKingdomLogoPublicUrl } from '@/api/kingdoms'
import { ICON_KEYS, ICON_MAP } from '@/assets/kingdom-icons'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Tables } from '@/types/supabase'
import { useMemo } from 'react'

export function KingdomBanner({ kingdom }: { kingdom: Tables<'kingdoms'> }) {
  const logoSource = (kingdom.logo_source as 'icon' | 'uploaded') ?? 'icon'
  const iconUrl =
    logoSource === 'icon'
      ? ICON_MAP[kingdom.icon_key ?? ICON_KEYS[0]]
      : ICON_MAP[ICON_KEYS[0]]

  const uploadedUrl = useMemo(
    () => getKingdomLogoPublicUrl(kingdom.kingdom),
    [kingdom.kingdom]
  )

  return (
    <Card
      className='border-1 shadow-sm'
      style={{ borderColor: kingdom.color_hex ?? '' }}
    >
      <CardContent>
        <div className='flex items-center gap-4'>
          <div className='rounded-full ring-1 ring-border overflow-hidden'>
            <img
              src={logoSource === 'icon' ? iconUrl : uploadedUrl}
              alt=''
              className='h-20 w-20 object-contain p-2'
              draggable={false}
            />
          </div>

          <div className='min-w-0 flex-1'>
            <div className='text-base sm:text-lg font-semibold truncate'>
              <span className='mr-2'>[{kingdom.alliance_tag ?? ''}]</span>
              <span>{kingdom.alliance_name ?? ''}</span>
            </div>

            <p
              className={cn(
                'mt-1 text-sm text-muted-foreground leading-6',
                'line-clamp-2 relative',
                "after:content-[''] after:pointer-events-none",
                'after:absolute after:right-0 after:bottom-0',
                'after:h-[1.5em] after:w-24',
                'after:bg-gradient-to-r after:from-transparent after:to-[hsl(var(--card))]'
              )}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
              at facilisis ipsum. Pellentesque habitant morbi tristique senectus
              et netus et malesuada fames ac turpis egestas. Vestibulum ante
              ipsum primis in faucibus orci luctus et ultrices posuere cubilia
              curae;
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
