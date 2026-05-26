import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { CategoryTree } from '@/features/categories/CategoryTree'
import { useAdminCategories, useCategoryMutations } from '@/hooks/queries/useCategories'
import { useToast } from '@/hooks/useToast'
import { buildCategoryTree } from '@/utils/category-tree'
import type { Category, CategoryPayload } from '@/types/category'
import { useState } from 'react'

export function AdminCategoriesPage() {
  const { data: flat = [], isLoading } = useAdminCategories()
  const tree = buildCategoryTree(flat)
  const { create, update, remove } = useCategoryMutations()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState<CategoryPayload>({
    name: '',
    slug: '',
    parent_id: null,
    is_active: true,
    sort_order: 0,
  })

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', slug: '', parent_id: null, is_active: true, sort_order: 0 })
    setOpen(true)
  }

  const openEdit = (cat: Category) => {
    setEditing(cat)
    setForm({
      name: cat.name,
      slug: cat.slug,
      parent_id: cat.parent_id,
      image_url: cat.image_url,
      description: cat.description,
      sort_order: cat.sort_order,
      is_active: cat.is_active,
    })
    setOpen(true)
  }

  const handleSave = async () => {
    try {
      if (editing) await update.mutateAsync({ id: editing.id, payload: form })
      else await create.mutateAsync(form)
      toast.success(editing ? 'Category updated' : 'Category created')
      setOpen(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed')
    }
  }

  const handleDelete = async (cat: Category) => {
    if (!confirm(`Delete "${cat.name}"?`)) return
    try {
      await remove.mutateAsync(cat.id)
      toast.success('Category deleted')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Delete failed')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Categories</h1>
        <Button onClick={openCreate}>Add Category</Button>
      </div>
      <div className="rounded-2xl border border-ink-100 bg-white p-4">
        {isLoading ? (
          <p className="text-sm text-ink-500">Loading...</p>
        ) : (
          <CategoryTree nodes={tree} adminMode onEdit={openEdit} onDelete={handleDelete} />
        )}
      </div>

      <Modal open={open} title={editing ? 'Edit Category' : 'New Category'} onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <Input
            label="Image URL"
            value={form.image_url ?? ''}
            onChange={(e) => setForm({ ...form, image_url: e.target.value || null })}
          />
          <Select
            label="Parent category"
            value={form.parent_id ?? ''}
            onChange={(e) => setForm({ ...form, parent_id: e.target.value || null })}
            options={[
              { value: '', label: 'None (root)' },
              ...flat
                .filter((c) => c.id !== editing?.id)
                .map((c) => ({ value: c.id, label: c.name })),
            ]}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.is_active ?? true}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
            />
            Active
          </label>
          <Button className="w-full" onClick={handleSave} loading={create.isPending || update.isPending}>
            Save
          </Button>
        </div>
      </Modal>
    </div>
  )
}
