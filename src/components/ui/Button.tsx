import { cn } from '@/lib/cn'
import type { ButtonHTMLAttributes } from 'react'

const variants = {
  primary: 'bg-brand-500 text-ink-900 hover:bg-brand-600 shadow-sm',
  secondary: 'bg-ink-900 text-white hover:bg-ink-700',
  outline: 'border border-ink-100 bg-white text-ink-900 hover:bg-muted',
  heroOutline: 'border-2 border-[#d4def2] bg-transparent text-white hover:bg-white/10',
  ghost: 'text-ink-700 hover:bg-muted',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  color?: 'secondary'
  loading?: boolean
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  color,
  loading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const resolvedVariant = color === 'secondary' ? 'secondary' : variant

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-60',
        variants[resolvedVariant],
        sizes[size],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  )
}
