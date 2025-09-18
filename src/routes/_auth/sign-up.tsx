import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { supabase } from '@/lib/supabase'
import { useForm } from '@tanstack/react-form'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_auth/sign-up')({
  component: SignUpComponent,
})

function SignUpComponent() {
  const navigate = useNavigate()
  const [serverMsg, setServerMsg] = useState<string | null>(null)
  const form = useForm({
    defaultValues: { displayName: '', email: '', password: '' },
    onSubmit: async ({ value }) => {
      setServerMsg(null)

      const display_name = value.displayName.trim()
      if (display_name.length < 2) {
        setServerMsg('Display name must be at least 2 characters.')
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email: value.email,
        password: value.password,
        options: {
          data: { display_name },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      })

      if (error) {
        setServerMsg(error.message)
        return
      }

      if (data.user && data.session) {
        navigate({ to: '/' })
      } else {
        setServerMsg('Check your email to confirm your account, then log in.')
      }
    },
  })

  return (
    <div className='mx-auto max-w-sm p-4'>
      <Card>
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              void form.handleSubmit()
            }}
            className='space-y-4'
          >
            <form.Field
              name='displayName'
              validators={{
                onChange: ({ value }) =>
                  value.trim().length < 2 ? 'Min 2 characters' : null,
              }}
            >
              {(field) => (
                <div className='space-y-1'>
                  <Label htmlFor='displayName'>Display name</Label>
                  <Input
                    id='displayName'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    autoComplete='name'
                    placeholder='e.g. Alex Doe'
                  />
                  {field.state.meta.errors.length ? (
                    <p className='text-sm text-destructive'>
                      {field.state.meta.errors[0]}
                    </p>
                  ) : null}
                </div>
              )}
            </form.Field>

            <form.Field
              name='email'
              validators={{
                onChange: ({ value }) => (!value ? 'Email is required' : null),
              }}
            >
              {(field) => (
                <div className='space-y-1'>
                  <Label htmlFor='email'>Email</Label>
                  <Input
                    id='email'
                    type='email'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    required
                    autoComplete='email'
                  />
                  {field.state.meta.errors.length ? (
                    <p className='text-sm text-destructive'>
                      {field.state.meta.errors[0]}
                    </p>
                  ) : null}
                </div>
              )}
            </form.Field>

            <form.Field
              name='password'
              validators={{
                onChange: ({ value }) =>
                  value.length < 6 ? 'Min 6 characters' : null,
              }}
            >
              {(field) => (
                <div className='space-y-1'>
                  <Label htmlFor='password'>Password</Label>
                  <Input
                    id='password'
                    type='password'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    required
                    autoComplete='new-password'
                  />
                  {field.state.meta.errors.length ? (
                    <p className='text-sm text-destructive'>
                      {field.state.meta.errors[0]}
                    </p>
                  ) : null}
                </div>
              )}
            </form.Field>

            {serverMsg ? (
              <p className='text-sm text-muted-foreground'>{serverMsg}</p>
            ) : null}

            <Button
              type='submit'
              disabled={form.state.isSubmitting}
              className='w-full'
            >
              {form.state.isSubmitting ? 'Creating account…' : 'Sign up'}
            </Button>
          </form>
          <Separator className='my-4' />
          <div className='text-sm text-muted-foreground'>
            Already have an account?{' '}
            <Link to='/sign-in' className='underline underline-offset-4'>
              Sign in
            </Link>
          </div>
        </CardContent>
        <CardFooter />
      </Card>
    </div>
  )
}
