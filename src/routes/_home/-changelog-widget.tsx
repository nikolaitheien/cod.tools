import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { ListChecks, RssIcon } from 'lucide-react'
import { useState } from 'react'
import { entries } from './-assets/changelog'

type Tag = 'New' | 'Improvement' | 'Fix' | 'Change' | 'Deprecated' | 'Notice'

const TAG_STYLES: Record<Tag, string> = {
  New: 'bg-emerald-500/10 text-emerald-500',
  Improvement: 'bg-sky-500/10 text-sky-500',
  Fix: 'bg-amber-500/10 text-amber-500',
  Change: 'bg-indigo-500/10 text-indigo-500',
  Deprecated: 'bg-rose-500/10 text-rose-500',
  Notice: 'bg-purple-500/10 text-purple-500',
}

function richBadges(tag: string): string {
  return (
    (TAG_STYLES as Record<string, string>)[tag] ??
    'bg-muted text-foreground/70 border-border'
  )
}

type Props = {
  className?: string
  previewCount?: number
}

export function ChangelogWidget({ className, previewCount = 3 }: Props) {
  const [open, setOpen] = useState(false)
  const full = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
  const preview = full.slice(0, previewCount)

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setOpen(true)
    }
  }

  return (
    <>
      <Card
        role='button'
        tabIndex={0}
        aria-label='Open changelog'
        onKeyDown={handleCardKeyDown}
        onClick={() => setOpen(true)}
        className={cn(
          'group cursor-pointer select-none border-2 transition-all',
          'hover:border-primary/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          'active:scale-[0.99]',
          className
        )}
      >
        <CardContent className='py-4'>
          <div className='flex items-start gap-3'>
            <div className='rounded-xl border p-2 transition-colors group-hover:bg-primary/5'>
              <ListChecks className='h-5 w-5' aria-hidden />
            </div>
            <div className='min-w-0'>
              <h3 className='text-sm font-medium leading-tight'>
                Recent updates
              </h3>
              <p className='text-sm text-muted-foreground'>
                See what changed in{' '}
                <code className='px-1 rounded bg-muted font-mono'>
                  cod.tools
                </code>
                .
              </p>
            </div>
          </div>

          <div className='mt-3 space-y-2'>
            {preview.map((item) => (
              <div
                key={`${item.date}-${item.title}`}
                className='rounded-lg border p-3 bg-background'
              >
                <div className='flex items-center gap-2 text-xs'>
                  <Badge variant='outline' className={richBadges(item.tag)}>
                    {item.tag}
                  </Badge>
                  <span className='text-muted-foreground'>•</span>
                  <time className='text-muted-foreground' dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString()}
                  </time>
                </div>
                <div className='mt-1 text-sm font-medium leading-tight truncate'>
                  {item.title}
                </div>

                <div className='relative mt-1'>
                  {/* Keep preview single-line */}
                  <p className='text-sm text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis pr-10'>
                    {item.body}
                  </p>
                  <span
                    aria-hidden
                    className='pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent'
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className='sm:max-w-2xl overflow-hidden'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>
              <RssIcon className='h-5 w-5' />
              Changelog
            </DialogTitle>
            <DialogDescription>All recent changes and fixes.</DialogDescription>
          </DialogHeader>

          {/* Ensure the scroll area itself never pushes width */}
          <ScrollArea className='w-full max-w-full max-h-[60vh] pr-3'>
            <div className='space-y-3 w-full max-w-full'>
              {full.map((item) => (
                <article
                  key={`${item.date}-${item.title}`}
                  className='rounded-lg border p-3 bg-background w-full max-w-full min-w-0'
                >
                  <div className='flex items-center gap-2 text-sm'>
                    <Badge variant='outline' className={richBadges(item.tag)}>
                      {item.tag}
                    </Badge>
                    <span className='text-muted-foreground'>•</span>
                    <time
                      className='text-muted-foreground text-xs'
                      dateTime={item.date}
                    >
                      {new Date(item.date).toLocaleDateString()}
                    </time>
                  </div>
                  <h3 className='mt-1 text-sm font-medium leading-tight'>
                    {item.title}
                  </h3>

                  <div className='relative mt-1'>
                    {/* Wrap text inside the dialog to avoid horizontal overflow */}
                    <p className='text-sm text-muted-foreground whitespace-normal break-words pr-12'>
                      {item.body}
                    </p>
                    <span
                      aria-hidden
                      className='pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-background to-transparent'
                    />
                  </div>
                </article>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  )
}
