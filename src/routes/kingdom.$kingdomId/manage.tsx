import { getOfficer } from '@/api/officers'
import FluidHeading from '@/components/fluid-heading'
import { Separator } from '@/components/ui/separator'
import { qk } from '@/lib/query'
import { useKingdom } from '@/queries/kingdoms'
import { useOfficersList } from '@/queries/officers'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { LayoutDashboardIcon } from 'lucide-react'
import { AllianceIdentityForm } from './-alliance-identity-form'
import { KingdomBanner } from './-kingdom-banner'
import { KingdomColorForm } from './-kingdom-color-form'
import { KingdomLogoForm } from './-kingdom-logo-form'

export const Route = createFileRoute('/kingdom/$kingdomId/manage')({
  params: {
    parse: (p) => {
      const k = Number(p.kingdomId)
      if (!Number.isInteger(k) || k < 1) {
        throw redirect({ to: '/', search: { r: 'bad-kingdom' } })
      }
      return { kingdomId: k }
    },
    stringify: (p) => ({ kingdomId: String(p.kingdomId) }),
  },
  beforeLoad: async ({ params, context }) => {
    const officer = await context.qc.ensureQueryData({
      queryKey: qk.officer,
      queryFn: getOfficer,
      staleTime: 60_000,
    })
    if (!officer) throw redirect({ to: '/', search: { r: 'no-officer' } })
    if (officer.kingdom !== params.kingdomId) {
      throw redirect({
        to: '/kingdom/$kingdomId/manage',
        params: { kingdomId: officer.kingdom },
        search: { r: 'wrong-kingdom' },
      })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { kingdomId } = Route.useParams()
  const { data: kingdom, isLoading } = useKingdom(kingdomId)
  const { data: officers } = useOfficersList(kingdomId)

  if (isLoading || !kingdom) {
    return (
      <div className='w-full p-2'>
        <FluidHeading
          title={`Manage Kingdom #${kingdomId}`}
          Icon={LayoutDashboardIcon}
        />
        <div className='mt-6 text-sm text-muted-foreground'>Loading…</div>
      </div>
    )
  }

  return (
    <div className='w-full'>
      <FluidHeading
        title={`Manage [${kingdom?.alliance_tag}]`}
        Icon={LayoutDashboardIcon}
      />
      <p className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 max-w-prose mb-10'>
        Make changes to your kingdom.
      </p>

      <div className='grid grid-cols-1 lg:grid-cols-[1fr_1px_320px] gap-10 lg:gap-12 p-2 items-start'>
        <div className='space-y-6'>
          <KingdomBanner kingdom={kingdom} />
          <Separator />
          <AllianceIdentityForm kingdom={kingdom} />
          <KingdomLogoForm kingdom={kingdom} />
          <KingdomColorForm kingdom={kingdom} />
        </div>

        <div className='hidden lg:block bg-border self-stretch' aria-hidden />

        <aside className='space-y-6'>
          <div>
            <div className='text-sm font-medium'>Officers</div>
          </div>
          <div className='space-y-3'>
            {(officers ?? []).map((o) => (
              <div key={o.user_id} className='flex items-center gap-3'>
                {o.avatar_url ? (
                  <img
                    src={o.avatar_url}
                    alt=''
                    className='h-8 w-8 rounded-full object-cover'
                  />
                ) : (
                  <div className='h-8 w-8 rounded-full bg-muted' />
                )}
                <div className='text-sm'>{o.display_name ?? o.user_id}</div>
              </div>
            ))}
            {!officers?.length && (
              <div className='text-sm text-muted-foreground'>
                No officers found.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
