import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { config } from '@/constants/config'
import type { AdminUser } from '@/types/auth'
import { readStorage, removeStorage, writeStorage } from '@/utils/storage'

interface AuthState {
  accessToken: string | null
  user: AdminUser | null
}

interface StoredAuth {
  accessToken: string
  user?: AdminUser | null
}

const stored = readStorage<StoredAuth | null>(config.authStorageKey, null)

const initialState: AuthState = {
  accessToken: stored?.accessToken ?? null,
  user: stored?.user ?? null,
}

function persist(state: AuthState) {
  if (!state.accessToken) {
    removeStorage(config.authStorageKey)
    return
  }
  writeStorage(config.authStorageKey, {
    accessToken: state.accessToken,
    user: state.user,
  })
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ accessToken: string; user?: AdminUser | null }>) => {
      state.accessToken = action.payload.accessToken
      if (action.payload.user !== undefined) state.user = action.payload.user
      persist(state)
    },
    setUser: (state, action: PayloadAction<AdminUser | null>) => {
      state.user = action.payload
      persist(state)
    },
    logout: (state) => {
      state.accessToken = null
      state.user = null
      persist(state)
    },
  },
})

export const { setCredentials, setUser, logout } = authSlice.actions
export const authReducer = authSlice.reducer

export const selectIsAuthenticated = (state: { auth: AuthState }) => Boolean(state.auth.accessToken)
export const selectAuthUser = (state: { auth: AuthState }) => state.auth.user
