import { Separator } from '@/components/ui/separator'
import { createFileRoute } from '@tanstack/react-router'
import { ChangelogWidget } from './-changelog-widget'
// import { FeedbackDialogWidget } from './-feedback-widget'
import { GridWidget } from './-grid-widget'

export const Route = createFileRoute('/_home/')({
  component: IndexComponent,
})

export function IndexComponent() {
  return (
    <div className='w-full mx-auto'>
      <header className='relative z-10 mb-12'>
        <img
          src='/logo_text.svg'
          alt='cod.tools'
          draggable={false}
          className='w-44 md:w-56 h-auto'
        />
        <p className='mt-2 text-white/70 max-w-2xl text-sm md:text-base'>
          Tools, utilities, and data for{' '}
          <span className='font-semibold'>Call of Dragons</span>
        </p>
      </header>

      <main className='grid grid-cols-1 lg:grid-cols-[2fr_1px_1fr] lg:gap-6'>
        <section className='min-w-0'>
          <GridWidget />
        </section>

        <Separator
          className='my-6 lg:my-0 lg:block lg:row-span-1 lg:h-full lg:w-px lg:bg-border'
          orientation='vertical'
        />

        <aside className='min-w-0 space-y-3'>
          <ChangelogWidget previewCount={4} />
          {/* <FeedbackDialogWidget /> */}
        </aside>
      </main>
    </div>
  )
}
