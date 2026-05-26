import { cn } from '@/lib/cn'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => React.ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (row: T) => string
  emptyMessage?: string
}

export function DataTable<T>({ columns, data, keyExtractor, emptyMessage = 'No data' }: DataTableProps<T>) {
  if (!data.length) {
    return <p className="rounded-xl bg-muted px-4 py-8 text-center text-sm text-ink-500">{emptyMessage}</p>
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-ink-100 bg-muted/60">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={cn('px-4 py-3 font-semibold text-ink-700', col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={keyExtractor(row)} className="border-b border-ink-100 last:border-0 hover:bg-muted/40">
              {columns.map((col) => (
                <td key={col.key} className={cn('px-4 py-3', col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
