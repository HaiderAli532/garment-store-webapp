export type OrderStatus = 'pending' | 'confirmed' | 'cancelled' | 'fulfilled'

export interface OrderItem {
  id: string
  product_id: string | null
  product_name: string
  unit_price: number
  size: string
  quantity: number
  line_total: number
  product_image_url: string | null
}

export interface Order {
  id: string
  order_number: string
  status: OrderStatus
  customer_name: string
  customer_email: string
  customer_phone: string | null
  shipping_line1: string
  shipping_line2: string | null
  shipping_city: string
  shipping_state: string | null
  shipping_postal_code: string
  shipping_country: string
  subtotal: number
  shipping_amount: number
  total: number
  currency: string
  notes: string | null
  created_at: string
  items: OrderItem[]
}

export interface CheckoutItemPayload {
  product_id: string
  size: string
  quantity: number
}

export interface CreateOrderPayload {
  customer_name: string
  customer_email: string
  customer_phone?: string
  shipping_line1: string
  shipping_line2?: string
  shipping_city: string
  shipping_state?: string
  shipping_postal_code: string
  shipping_country?: string
  notes?: string
  items: CheckoutItemPayload[]
}
