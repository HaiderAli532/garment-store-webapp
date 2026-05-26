import { apiClient } from '@/api/axios.client'
import { ENDPOINTS } from '@/api/endpoints'
import { config } from '@/constants/config'
import { mockApi } from '@/lib/mock-data'
import type { AdminUser, AuthTokens, LoginPayload } from '@/types/auth'

export const authService = {
  async login(payload: LoginPayload): Promise<AuthTokens> {
    if (config.useMockApi) return mockApi.login(payload.email, payload.password)
    const { data } = await apiClient.post<AuthTokens>(ENDPOINTS.auth.login, payload)
    return data
  },

  async me(): Promise<AdminUser> {
    if (config.useMockApi) return mockApi.me()
    const { data } = await apiClient.get<AdminUser>(ENDPOINTS.auth.me)
    return data
  },
}
