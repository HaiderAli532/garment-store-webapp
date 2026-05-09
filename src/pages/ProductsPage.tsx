import { Box, FormControl, Grid, InputLabel, MenuItem, Paper, Select, Stack, Typography } from '@mui/material'
import { products } from '../data/products'
import { ProductCard } from '../components/shared/ProductCard'
import { useCart } from '../hooks/useCart'

export function ProductsPage() {
  const { addToCart } = useCart()

  return (
    <Stack spacing={3}>
      <Box className="hero-block hero-small">
        <Typography variant="overline" color="#ffe4aa">Collection</Typography>
        <Typography variant="h3" color="white" sx={{ fontWeight: 700 }}>Kidswear Essentials</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6">Filters</Typography>
            <Typography variant="body2" color="text.secondary">Category, age and pricing can be connected to backend later.</Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <Paper sx={{ p: 2, mb: 2, borderRadius: 3, display: 'flex', justifyContent: 'space-between' }}>
            <Typography>Showing {products.length} products</Typography>
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Sort</InputLabel>
              <Select label="Sort" defaultValue="featured">
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="low">Price: Low to High</MenuItem>
                <MenuItem value="high">Price: High to Low</MenuItem>
              </Select>
            </FormControl>
          </Paper>
          <Grid container spacing={2}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6 }}>
                <ProductCard product={product} onAddToCart={addToCart} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Stack>
  )
}
