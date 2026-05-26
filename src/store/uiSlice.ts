import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

interface UiState {
  mobileNavOpen: boolean
  toasts: ToastMessage[]
}

const initialState: UiState = {
  mobileNavOpen: false,
  toasts: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileNavOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileNavOpen = action.payload
    },
    addToast: (state, action: PayloadAction<Omit<ToastMessage, 'id'>>) => {
      state.toasts.push({ ...action.payload, id: crypto.randomUUID() })
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const { setMobileNavOpen, addToast, removeToast } = uiSlice.actions
export const uiReducer = uiSlice.reducer
