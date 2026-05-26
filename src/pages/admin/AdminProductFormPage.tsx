import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { ROUTES } from '@/constants/routes'
import { useAdminCategories } from '@/hooks/queries/useCategories'
import { useAdminProducts, useProductMutations } from '@/hooks/queries/useProducts'
import { useToast } from '@/hooks/useToast'
import type { ProductPayload } from '@/types/product'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export function AdminProductFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const toast = useToast()
  const { data: categories = [] } = useAdminCategories()
  const { data: productsData } = useAdminProducts({ page: 1, page_size: 100 })
  const { create, update } = useProductMutations()

  const leafCategories = categories.filter(
    (c) => !categories.some((child) => child.parent_id === c.id),
  )

  const [form, setForm] = useState<ProductPayload>({
    category_id: '',
    name: '',
    slug: '',
    description: '',
    price: 0,
    rating: null,
    is_active: true,
    images: [{ url: '', is_primary: true }],
    sizes: [{ size_label: 'S' }],
  })

  useEffect(() => {
    if (!isEdit || !id) return
    const product = productsData?.items.find((p) => p.id === id)
    if (!product) return
    setForm({
      category_id: product.category_id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      rating: product.rating,
      is_active: product.is_active,
      images: product.images.map((img) => ({
        url: img.url,
        alt_text: img.alt_text ?? undefined,
        sort_order: img.sort_order,
        is_primary: img.is_primary,
      })),
      sizes: product.sizes.map((s) => ({ size_label: s.size_label, sort_order: s.sort_order })),
    })
  }, [isEdit, id, productsData])

  const handleSave = async () => {
    try {
      if (isEdit && id) await update.mutateAsync({ id, payload: form })
      else await create.mutateAsync(form)
      toast.success('Product saved')
      void navigate(ROUTES.admin.products)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed')
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-display text-2xl font-bold">{isEdit ? 'Edit Product' : 'New Product'}</h1>
      <div className="space-y-4 rounded-2xl border border-ink-100 bg-white p-6">
        <Select
          label="Category (leaf)"
          value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}
          options={[
            { value: '', label: 'Select category' },
            ...leafCategories.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
        <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        <Textarea
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <Input
          label="Price"
          type="number"
          step="0.01"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.is_active ?? true}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
          />
          Active
        </label>

        <div>
          <p className="mb-2 text-sm font-semibold">Images (URLs)</p>
          {form.images?.map((img, i) => (
            <div key={i} className="mb-2 flex gap-2">
              <Input
                placeholder="Image URL"
                value={img.url}
                onChange={(e) => {
                  const images = [...(form.images ?? [])]
                  images[i] = { ...images[i], url: e.target.value }
                  setForm({ ...form, images })
                }}
              />
              {img.url && <img src={img.url} alt="" className="h-12 w-12 rounded object-cover" />}
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() =>
              setForm({
                ...form,
                images: [...(form.images ?? []), { url: '', is_primary: false }],
              })
            }
          >
            + Add image
          </Button>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">Sizes</p>
          {form.sizes?.map((s, i) => (
            <Input
              key={i}
              className="mb-2"
              placeholder="Size label"
              value={s.size_label}
              onChange={(e) => {
                const sizes = [...(form.sizes ?? [])]
                sizes[i] = { ...sizes[i], size_label: e.target.value }
                setForm({ ...form, sizes })
              }}
            />
          ))}
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() => setForm({ ...form, sizes: [...(form.sizes ?? []), { size_label: '' }] })}
          >
            + Add size
          </Button>
        </div>

        <Button onClick={handleSave} loading={create.isPending || update.isPending}>
          Save Product
        </Button>
      </div>
    </div>
  )
}
