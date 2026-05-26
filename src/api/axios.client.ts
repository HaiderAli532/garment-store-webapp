import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { config } from '@/constants/config'
import type { ApiErrorBody } from '@/types/api'

const pendingControllers = new Map<string, AbortController>()

export const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((req: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(config.authStorageKey)
  if (token) {
    const parsed = JSON.parse(token) as { accessToken?: string }
    if (parsed.accessToken) {
      req.headers.Authorization = `Bearer ${parsed.accessToken}`
    }
  }
  return req
})

apiClient.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ApiErrorBody>) => {
    const message =
      typeof error.response?.data?.detail === 'string'
        ? error.response.data.detail
        : error.response?.data?.message ?? error.message ?? 'Request failed'
    return Promise.reject(new Error(message))
  },
)

export function createCancellableRequest(key: string) {
  pendingControllers.get(key)?.abort()
  const controller = new AbortController()
  pendingControllers.set(key, controller)
  return controller.signal
}

export function clearCancellableRequest(key: string) {
  pendingControllers.delete(key)
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  return 'Something went wrong'
}
