import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/queries/useAuth'
import { useToast } from '@/hooks/useToast'
import { loginSchema, type LoginFormValues } from '@/schemas/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

export function AdminLoginPage() {
  const { isAuthenticated, loginMutation } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? ROUTES.admin.dashboard

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  if (isAuthenticated) return <Navigate to={ROUTES.admin.dashboard} replace />

  const onSubmit = handleSubmit(async (values) => {
    try {
      await loginMutation.mutateAsync(values)
      toast.success('Welcome back!')
      void navigate(from, { replace: true })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Login failed')
    }
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 p-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-4 rounded-2xl border border-ink-100 bg-white p-8 shadow-sm"
      >
        <h1 className="font-display text-2xl font-bold">Admin Login</h1>
        <p className="text-sm text-ink-500">Sign in to manage your store.</p>
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
        <Button type="submit" className="w-full" loading={loginMutation.isPending}>
          Sign In
        </Button>
        <p className="text-center text-xs text-ink-500">
          Mock: admin@garmentstore.com / admin123
        </p>
      </form>
    </div>
  )
}
