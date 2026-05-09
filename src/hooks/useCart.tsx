import { createContext, useContext, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type { CartItem } from '../types/cart'
import type { Product } from '../types/product'
import { readCart, writeCart } from '../services/cartStorage'

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  addToCart: (product: Product) => void
  updateQty: (id: string, delta: number) => void
  removeItem: (id: string) => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>(() => readCart())

  const persist = (next: CartItem[]) => {
    setItems(next)
    writeCart(next)
  }

  const addToCart = (product: Product) => {
    const existing = items.find((item) => item.id === product.id)
    if (existing) {
      persist(items.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)))
      return
    }
    persist([...items, { id: product.id, name: product.name, image: product.image, price: product.price, qty: 1 }])
  }

  const updateQty = (id: string, delta: number) => {
    const next = items
      .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0)
    persist(next)
  }

  const removeItem = (id: string) => {
    persist(items.filter((item) => item.id !== id))
  }

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      subtotal: items.reduce((sum, item) => sum + item.qty * item.price, 0),
      addToCart,
      updateQty,
      removeItem,
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
