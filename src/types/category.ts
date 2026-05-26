export interface Category {
  id: string
  parent_id: string | null
  name: string
  slug: string
  image_url: string | null
  description: string | null
  sort_order: number
  is_active: boolean
  children?: Category[]
}

export interface CategoryPayload {
  name: string
  slug: string
  parent_id?: string | null
  image_url?: string | null
  description?: string | null
  sort_order?: number
  is_active?: boolean
}
