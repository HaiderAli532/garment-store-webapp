import { Box, Divider, Grid, IconButton, Paper, Stack, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { useCart } from '../hooks/useCart'
import { AppButton } from '../components/shared/AppButton'
import { formatUSD } from '../utils/currency'

const SHIPPING = 6

export function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart()
  const total = items.length ? subtotal + SHIPPING : 0

  return (
    <Stack spacing={3}>
      <Box className="hero-block hero-small">
        <Typography variant="overline" color="#ffe4aa">Your Cart</Typography>
        <Typography variant="h3" color="white" sx={{ fontWeight: 700 }}>Almost There!</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Cart Items</Typography>
            {!items.length && <Typography color="text.secondary">No items in cart yet.</Typography>}
            {items.map((item) => (
              <Box key={item.id} sx={{ display: 'grid', gridTemplateColumns: '88px 1fr auto', gap: 2, alignItems: 'center', py: 1 }}>
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div>
                  <Typography sx={{ fontWeight: 600 }}>{item.name}</Typography>
                  <Typography color="primary" sx={{ fontWeight: 700 }}>{formatUSD(item.price)}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <AppButton size="small" variant="outlined" onClick={() => updateQty(item.id, -1)}>-</AppButton>
                    <Typography sx={{ pt: 0.5 }}>{item.qty}</Typography>
                    <AppButton size="small" variant="outlined" onClick={() => updateQty(item.id, 1)}>+</AppButton>
                    <IconButton onClick={() => removeItem(item.id)} color="error"><DeleteIcon /></IconButton>
                  </Box>
                </div>
                <Typography sx={{ fontWeight: 700 }}>{formatUSD(item.price * item.qty)}</Typography>
                <Divider sx={{ gridColumn: '1 / -1' }} />
              </Box>
            ))}
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6">Order Summary</Typography>
            <Typography sx={{ mt: 1 }}>Subtotal: <strong>{formatUSD(subtotal)}</strong></Typography>
            <Typography>Shipping: <strong>{formatUSD(items.length ? SHIPPING : 0)}</strong></Typography>
            <Divider sx={{ my: 1 }} />
            <Typography>Total: <strong>{formatUSD(total)}</strong></Typography>
            <AppButton sx={{ mt: 2, width: '100%' }}>Proceed to Checkout</AppButton>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  )
}
