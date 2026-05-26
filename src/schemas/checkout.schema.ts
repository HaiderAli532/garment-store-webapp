import { z } from 'zod'

export const checkoutSchema = z.object({
  customer_name: z.string().min(2, 'Name is required'),
  customer_email: z.email('Enter a valid email'),
  customer_phone: z.string().optional(),
  shipping_line1: z.string().min(3, 'Address is required'),
  shipping_line2: z.string().optional(),
  shipping_city: z.string().min(2, 'City is required'),
  shipping_state: z.string().optional(),
  shipping_postal_code: z.string().min(3, 'Postal code is required'),
  shipping_country: z.string().length(2),
  notes: z.string().optional(),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
