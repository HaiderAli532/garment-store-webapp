import { AppRouter } from './router/AppRouter'
import { CartProvider } from '../hooks/useCart'

export default function App() {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  )
}
