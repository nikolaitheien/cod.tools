import { usePlayersQuery } from '@/api/players'
import FluidHeading from '@/components/fluid-heading'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { columns } from '@/routes/recruitment/players/-table/columns'
import { DataTable } from '@/routes/recruitment/players/-table/data-table'
import { createFileRoute } from '@tanstack/react-router'
import { Loader2Icon, UsersIcon } from 'lucide-react'

// TODO:
// 1. add "other" for langauge - the user can write it in themselves
// 2. languages selection bug in player recruitment

export const Route = createFileRoute('/recruitment/players/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = useAuth()
  const {
    data = [],
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = usePlayersQuery()

  return (
    <div className='w-full'>
      <FluidHeading title='Players' Icon={UsersIcon} />
      <p className='text-sm sm:text-base leading-relaxed text-muted-foreground md:leading-7 max-w-prose mb-8'>
        This table is a list of players that have registered themselves as free
        agents, and are actively looking for a new alliance. To see more
        detailed statistics about a player, you can click on their name to open
        their profile card.
      </p>

      {isLoading && (
        <div
          className='flex items-center gap-2 text-sm text-muted-foreground mb-6'
          aria-live='polite'
        >
          <Loader2Icon className='h-4 w-4 animate-spin' />
          Loading players…
        </div>
      )}

      {isError && (
        <Alert variant='destructive' className='mb-6'>
          <AlertTitle>Failed to load players</AlertTitle>
          <AlertDescription className='flex items-center justify-between gap-4'>
            <span>
              {(error as { message?: string })?.message ?? 'Unknown error'}
            </span>
            <Button
              onClick={() => refetch()}
              size='sm'
              variant='outline'
              disabled={isFetching}
            >
              {isFetching ? (
                <>
                  <Loader2Icon className='h-4 w-4 animate-spin mr-2' />
                  Retrying…
                </>
              ) : (
                'Retry'
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {!isLoading && !isError ? (
        <DataTable columns={columns} data={data} user={user} />
      ) : null}
    </div>
  )
}
