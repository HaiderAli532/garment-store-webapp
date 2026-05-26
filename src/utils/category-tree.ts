import type { Category } from '@/types/category'

export function buildCategoryTree(flat: Category[]): Category[] {
  const map = new Map<string, Category>()
  flat.forEach((c) => map.set(c.id, { ...c, children: [] }))

  const roots: Category[] = []
  map.forEach((node) => {
    if (node.parent_id && map.has(node.parent_id)) {
      map.get(node.parent_id)!.children!.push(node)
    } else {
      roots.push(node)
    }
  })

  const sortNodes = (nodes: Category[]) => {
    nodes.sort((a, b) => a.sort_order - b.sort_order)
    nodes.forEach((n) => n.children?.length && sortNodes(n.children))
  }
  sortNodes(roots)
  return roots
}

export function flattenCategoryTree(tree: Category[]): Category[] {
  const result: Category[] = []
  const walk = (nodes: Category[]) => {
    nodes.forEach((n) => {
      result.push(n)
      if (n.children?.length) walk(n.children)
    })
  }
  walk(tree)
  return result
}

export function findCategoryBreadcrumb(tree: Category[], slug: string): Category[] {
  const path: Category[] = []
  const dfs = (nodes: Category[]): boolean => {
    for (const node of nodes) {
      path.push(node)
      if (node.slug === slug) return true
      if (node.children?.length && dfs(node.children)) return true
      path.pop()
    }
    return false
  }
  if (dfs(tree)) return path
  return []
}
