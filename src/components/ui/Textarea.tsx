import { cn } from '@/lib/cn'
import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm font-medium text-ink-700">{label}</span>}
      <textarea
        className={cn(
          'min-h-24 w-full rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none ring-brand-500/30 focus:ring-2',
          error && 'border-red-400',
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}
