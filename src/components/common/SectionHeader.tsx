import type { ReactNode } from 'react'

interface SectionHeaderProps {
  id?: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeader({ id, title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 id={id} className="section-title text-2xl md:text-3xl">
          {title}
        </h2>
        {description && <p className="mt-1 max-w-2xl text-sm text-ink-500 md:text-base">{description}</p>}
      </div>
      {action}
    </div>
  )
}
