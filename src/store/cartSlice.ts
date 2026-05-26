import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { config } from '@/constants/config'
import type { CartItem } from '@/types/cart'
import type { Product } from '@/types/product'
import { readStorage, writeStorage } from '@/utils/storage'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: readStorage<CartItem[]>(config.cartStorageKey, []),
}

function persist(items: CartItem[]) {
  writeStorage(config.cartStorageKey, items)
}

function lineKey(productId: string, size: string) {
  return `${productId}:${size}`
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<{ product: Product; size: string; qty?: number }>,
    ) => {
      const { product, size, qty = 1 } = action.payload
      const image =
        product.primary_image_url ??
        product.images.find((i) => i.is_primary)?.url ??
        product.images[0]?.url ??
        ''
      const key = lineKey(product.id, size)
      const existing = state.items.find((i) => lineKey(i.productId, i.size) === key)
      if (existing) {
        existing.qty += qty
      } else {
        state.items.push({
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image,
          price: product.price,
          size,
          qty,
        })
      }
      persist(state.items)
    },
    updateQty: (state, action: PayloadAction<{ productId: string; size: string; delta: number }>) => {
      const key = lineKey(action.payload.productId, action.payload.size)
      state.items = state.items
        .map((item) =>
          lineKey(item.productId, item.size) === key
            ? { ...item, qty: item.qty + action.payload.delta }
            : item,
        )
        .filter((item) => item.qty > 0)
      persist(state.items)
    },
    removeItem: (state, action: PayloadAction<{ productId: string; size: string }>) => {
      const key = lineKey(action.payload.productId, action.payload.size)
      state.items = state.items.filter((i) => lineKey(i.productId, i.size) !== key)
      persist(state.items)
    },
    clearCart: (state) => {
      state.items = []
      persist(state.items)
    },
  },
})

export const { addItem, updateQty, removeItem, clearCart } = cartSlice.actions
export const cartReducer = cartSlice.reducer

export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.qty, 0)
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.qty * i.price, 0)
