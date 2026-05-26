import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'

interface PageHeroProps {
  overline: string
  title: string
  description?: string
  small?: boolean
  children?: ReactNode
  aside?: ReactNode
}

export function PageHero({ overline, title, description, small, children, aside }: PageHeroProps) {
  return (
    <section className={cn('hero-block', small && 'hero-small')}>
      <div className={cn(aside && 'grid items-center gap-6 md:grid-cols-2')}>
        <div className="space-y-3">
          <p className="hero-overline">{overline}</p>
          <h1
            className={cn(
              'font-display font-bold text-white',
              small ? 'text-2xl md:text-3xl' : 'text-3xl md:text-5xl',
            )}
          >
            {title}
          </h1>
          {description && <p className="hero-subtitle max-w-xl text-sm md:text-base">{description}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  )
}
