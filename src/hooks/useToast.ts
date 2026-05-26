import { addToast, removeToast } from '@/store/uiSlice'
import { useAppDispatch } from './useAppDispatch'

export function useToast() {
  const dispatch = useAppDispatch()
  return {
    success: (message: string) => dispatch(addToast({ type: 'success', message })),
    error: (message: string) => dispatch(addToast({ type: 'error', message })),
    info: (message: string) => dispatch(addToast({ type: 'info', message })),
    dismiss: (id: string) => dispatch(removeToast(id)),
  }
}
