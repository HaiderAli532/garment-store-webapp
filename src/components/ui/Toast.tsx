import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { cn } from '@/lib/cn'
import { removeToast } from '@/store/uiSlice'
import { useEffect } from 'react'

export function ToastContainer() {
  const toasts = useAppSelector((s) => s.ui.toasts)
  const dispatch = useAppDispatch()

  return (
    <div className="fixed right-4 bottom-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          type={toast.type}
          message={toast.message}
          onDismiss={() => dispatch(removeToast(toast.id))}
        />
      ))}
    </div>
  )
}

function ToastItem({
  type,
  message,
  onDismiss,
}: {
  type: 'success' | 'error' | 'info'
  message: string
  onDismiss: () => void
}) {
  useEffect(() => {
    const id = setTimeout(onDismiss, 4000)
    return () => clearTimeout(id)
  }, [onDismiss])

  return (
    <div
      className={cn(
        'rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg',
        type === 'success' && 'bg-emerald-600',
        type === 'error' && 'bg-red-600',
        type === 'info' && 'bg-ink-900',
      )}
      role="alert"
    >
      {message}
    </div>
  )
}
