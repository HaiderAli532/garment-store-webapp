import { cn } from '@/lib/cn'
import { ROUTES } from '@/constants/routes'
import type { Category } from '@/types/category'
import { Link } from 'react-router-dom'

interface CategoryTreeProps {
  nodes: Category[]
  depth?: number
  activeSlug?: string
  adminMode?: boolean
  onEdit?: (category: Category) => void
  onDelete?: (category: Category) => void
}

export function CategoryTree({
  nodes,
  depth = 0,
  activeSlug,
  adminMode,
  onEdit,
  onDelete,
}: CategoryTreeProps) {
  return (
    <ul className={cn(depth > 0 && 'ml-4 border-l border-ink-100 pl-3')}>
      {nodes.map((node) => (
        <li key={node.id} className="py-1">
          <div className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 hover:bg-muted">
            {adminMode ? (
              <span className={cn('text-sm font-medium', !node.is_active && 'text-ink-500 line-through')}>
                {node.name}
              </span>
            ) : (
              <Link
                to={ROUTES.category(node.slug)}
                className={cn(
                  'text-sm font-medium hover:text-brand-600',
                  activeSlug === node.slug && 'text-brand-700',
                )}
              >
                {node.name}
              </Link>
            )}
            {adminMode && (
              <div className="flex gap-1">
                <button type="button" className="text-xs text-brand-700" onClick={() => onEdit?.(node)}>
                  Edit
                </button>
                <button type="button" className="text-xs text-red-600" onClick={() => onDelete?.(node)}>
                  Delete
                </button>
              </div>
            )}
          </div>
          {node.children && node.children.length > 0 && (
            <CategoryTree
              nodes={node.children}
              depth={depth + 1}
              activeSlug={activeSlug}
              adminMode={adminMode}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )}
        </li>
      ))}
    </ul>
  )
}
