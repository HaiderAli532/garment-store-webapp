import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/queries/useAuth'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Skeleton } from '@/components/ui/Skeleton'

export function ProtectedRoute() {
  const { isAuthenticated, meQuery } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.admin.login} state={{ from: location }} replace />
  }

  if (meQuery.isLoading) {
    return (
      <div className="space-y-3 p-8">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  return <Outlet />
}
