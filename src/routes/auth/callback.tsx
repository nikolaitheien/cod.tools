import { FullscreenSpinner } from '@/components/fullscreen-spinner'
import { supabase } from '@/lib/supabase'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'

export const Route = createFileRoute('/auth/callback')({
  component: Callback,
})

function Callback() {
  const [status, setStatus] = useState<'working' | 'done' | 'error'>('working')
  const [message, setMessage] = useState<string>('Signing you in…')

  const href = useMemo(() => window.location.href, [])
  const next = useMemo(
    () => sessionStorage.getItem('post_auth_redirect') ?? '/',
    []
  )

  useEffect(() => {
    ;(async () => {
      try {
        const url = new URL(href)
        const code = url.searchParams.get('code')
        if (!code) {
          setMessage('Missing authorization code.')
          setStatus('error')
          setTimeout(
            () => (window.location.href = '/?r=auth-missing-code'),
            1500
          )
          return
        }

        setMessage('Creating your session…')
        await supabase.auth.exchangeCodeForSession(href)

        setMessage('All set! Redirecting…')
        setStatus('done')
        setTimeout(() => window.location.replace(next), 300)
      } catch (e) {
        console.error(e)
        setMessage('Could not complete sign-in.')
        setStatus('error')
        setTimeout(() => (window.location.href = '/?r=auth-failed'), 1500)
      }
    })()
  }, [href, next])

  return (
    <div className='min-h-dvh grid place-items-center p-6'>
      <div className='flex flex-col items-center gap-4'>
        <FullscreenSpinner />
        <p className='text-sm text-muted-foreground'>{message}</p>
        {status === 'error' && (
          <a href='/' className='text-sm underline underline-offset-4'>
            Go back home
          </a>
        )}
      </div>
    </div>
  )
}
