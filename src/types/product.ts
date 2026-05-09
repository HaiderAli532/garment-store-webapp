export interface Product {
  id: string
  name: string
  price: number
  rating: number
  image: string
  category: 'boys' | 'girls' | 'baby' | 'party' | 'unisex'
  description: string
  images?: string[]
}

export interface Category {
  id: string
  title: string
  image: string
}
