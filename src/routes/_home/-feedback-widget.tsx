// import {
//   makeTextValidators,
//   TextInputField,
// } from '@/components/form/text-field'
// import { makeTextareaValidators } from '@/components/form/textarea-field'
// import { Badge } from '@/components/ui/badge'
// import { Button } from '@/components/ui/button'
// import { Card, CardContent } from '@/components/ui/card'
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog'
// import { createFeedback } from '@/database/feedbacks'
// import { useAppForm } from '@/lib/app-form'
// import { cn } from '@/lib/utils'
// import { useMutation } from '@tanstack/react-query'
// import { MegaphoneIcon } from 'lucide-react'
// import { useState } from 'react'
// import { toast } from 'sonner'

// const CATEGORIES = ['bug', 'suggestion', 'other'] as const
// type Category = (typeof CATEGORIES)[number]

// const CATEGORY_CLASSES: Record<
//   Category,
//   { selected: string; unselected: string }
// > = {
//   bug: {
//     selected: 'bg-red-600/20 text-white border-red-600/20',
//     unselected: 'border-red-600/20 text-red-700',
//   },
//   suggestion: {
//     selected: 'bg-green-600/20 text-white border-green-600/20',
//     unselected: 'border-green-600/20 text-green-700',
//   },
//   other: {
//     selected: 'bg-blue-600/20 text-white border-blue-600/20',
//     unselected: 'border-blue-600/20 text-blue-700',
//   },
// }

// export function FeedbackDialogWidget({
//   className,
//   onSubmitted,
// }: {
//   className?: string
//   onSubmitted?: () => void
// }) {
//   const [open, setOpen] = useState(false)

//   const form = useAppForm({
//     defaultValues: {
//       title: '',
//       category: '',
//       message: '',
//     },
//     onSubmit: async ({ value }) => {
//       await mutation.mutateAsync({
//         title: value.title.trim(),
//         category: (value.category || 'other') as Category,
//         message: value.message.trim(),
//       })
//     },
//   })

//   const mutation = useMutation({
//     mutationFn: (values: {
//       title: string
//       category: Category
//       message: string
//     }) => createFeedback(values),
//     onSuccess: () => {
//       toast.success('Thanks for your feedback!')
//       form.reset()
//       setOpen(false)
//       onSubmitted?.()
//     },
//     onError: (err: unknown) => {
//       const message =
//         (err as any)?.message ?? 'Failed to submit feedback. Please try again.'
//       toast.error(message)
//     },
//   })

//   const handleCardKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' || e.key === ' ') {
//       e.preventDefault()
//       setOpen(true)
//     }
//   }

//   return (
//     <>
//       <Card
//         role='button'
//         tabIndex={0}
//         aria-label='Give feedback'
//         onKeyDown={handleCardKeyDown}
//         onClick={() => setOpen(true)}
//         className={cn(
//           'group cursor-pointer select-none border-2 transition-all',
//           'hover:border-primary/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
//           'active:scale-[0.99]',
//           className
//         )}
//       >
//         <CardContent className='flex items-center gap-3 py-4'>
//           <div className='rounded-xl border p-2 shrink-0 flex items-center justify-center transition-colors group-hover:bg-primary/5'>
//             <MegaphoneIcon className='h-5 w-5' aria-hidden />
//           </div>
//           <div className='min-w-0'>
//             <h3 className='text-sm font-medium leading-tight'>
//               Share feedback
//             </h3>
//             <p className='text-sm text-muted-foreground'>
//               Spotted a bug or have an idea? Tell us — takes under a minute.
//             </p>
//           </div>
//         </CardContent>
//       </Card>

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className='sm:max-w-2xl'>
//           <DialogHeader>
//             <DialogTitle className='flex items-center gap-2'>
//               <MegaphoneIcon className='h-5 w-5' />
//               Feedback
//             </DialogTitle>
//             <DialogDescription>
//               We'd love to hear from you. All fields are required.
//             </DialogDescription>
//           </DialogHeader>

//           <form
//             onSubmit={(e) => {
//               e.preventDefault()
//               e.stopPropagation()
//               form.handleSubmit()
//             }}
//             className='grid gap-6'
//           >
//             <form.AppField
//               name='title'
//               validators={makeTextValidators({
//                 required: true,
//                 maxLength: 120,
//               })}
//             >
//               {() => (
//                 <TextInputField
//                   label='Title'
//                   placeholder='Brief summary (e.g., Registration error)'
//                 />
//               )}
//             </form.AppField>

//             <form.AppField
//               name='category'
//               validators={{
//                 onChange: ({ value }) =>
//                   !value ? 'Category is required' : undefined,
//               }}
//             >
//               {(field) => (
//                 <div className='space-y-1.5'>
//                   <label className='text-sm font-medium'>Category</label>
//                   <div
//                     role='radiogroup'
//                     aria-label='Feedback category'
//                     className='flex flex-wrap gap-2 mt-1'
//                   >
//                     {CATEGORIES.map((cat) => {
//                       const selected = field.state.value === cat
//                       return (
//                         <button
//                           key={cat}
//                           type='button'
//                           role='radio'
//                           aria-checked={selected}
//                           onClick={() => field.handleChange(cat)}
//                           onBlur={field.handleBlur}
//                           className='rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
//                         >
//                           <Badge
//                             variant='outline'
//                             className={cn(
//                               'px-3 py-1 border-2 transition-colors',
//                               selected
//                                 ? CATEGORY_CLASSES[cat].selected
//                                 : CATEGORY_CLASSES[cat].unselected
//                             )}
//                           >
//                             {cat.charAt(0).toUpperCase() + cat.slice(1)}
//                           </Badge>
//                         </button>
//                       )
//                     })}
//                   </div>
//                   {field.state.meta.errors?.[0] ? (
//                     <p className='text-sm text-destructive'>
//                       {field.state.meta.errors[0]}
//                     </p>
//                   ) : null}
//                 </div>
//               )}
//             </form.AppField>

//             <form.AppField
//               name='message'
//               validators={makeTextareaValidators({
//                 maxLength: 5000,
//               })}
//             >
//               {(field) => (
//                 <field.TextareaField
//                   label='Message'
//                   placeholder='Describe the issue or idea…'
//                 />
//               )}
//             </form.AppField>

//             <DialogFooter className='gap-2 sm:gap-2'>
//               <Button
//                 type='button'
//                 variant='outline'
//                 onClick={() => form.reset()}
//               >
//                 Reset
//               </Button>

//               <form.Subscribe
//                 selector={(s) => [s.canSubmit, s.isSubmitting] as const}
//               >
//                 {([canSubmit, isSubmitting]) => (
//                   <Button type='submit' disabled={!canSubmit || isSubmitting}>
//                     {isSubmitting ? 'Submitting…' : 'Submit'}
//                   </Button>
//                 )}
//               </form.Subscribe>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//     </>
//   )
// }
