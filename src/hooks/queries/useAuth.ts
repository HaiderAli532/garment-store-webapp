import { useEffect } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { authService } from '@/services/auth.service'
import { logout, setCredentials, setUser } from '@/store/authSlice'
import type { LoginPayload } from '@/types/auth'
import { useAppDispatch, useAppSelector } from '../useAppDispatch'

export function useAuth() {
  const dispatch = useAppDispatch()
  const isAuthenticated = useAppSelector((s) => Boolean(s.auth.accessToken))
  const user = useAppSelector((s) => s.auth.user)

  const meQuery = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: () => authService.me(),
    enabled: isAuthenticated,
    retry: false,
  })

  const loginMutation = useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (tokens) => {
      dispatch(setCredentials({ accessToken: tokens.access_token }))
    },
  })

  const signOut = () => dispatch(logout())

  useEffect(() => {
    if (meQuery.data) dispatch(setUser(meQuery.data))
  }, [meQuery.data, dispatch])

  return { isAuthenticated, user: user ?? meQuery.data ?? null, loginMutation, signOut, meQuery }
}
