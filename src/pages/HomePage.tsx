import { Avatar, Box, Card, CardContent, CardMedia, Grid, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { categories, products } from '../data/products'
import { useCart } from '../hooks/useCart'
import { AppButton } from '../components/shared/AppButton'
import { ProductCard } from '../components/shared/ProductCard'

const testimonials = [
  {
    id: 'sarah',
    name: 'Sarah K.',
    text: 'The quality feels premium and the fit is perfect. My daughter loved every piece!',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'ahmed',
    name: 'Ahmed R.',
    text: 'Fast delivery and stylish outfits. It feels like a high-end kids brand.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'mina',
    name: 'Mina J.',
    text: 'Soft fabrics, vibrant colors, and easy ordering. This is now our go-to kids store.',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
]

export function HomePage() {
  const { addToCart } = useCart()

  return (
    <Stack spacing={4}>
      <Box className="hero-block">
        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" color="#ffe4aa">Spring-Summer 2026</Typography>
            <Typography variant="h3" color="white" sx={{ fontWeight: 700 }}>New Collection for Little Stars</Typography>
            <Typography color="#d8e5fa" sx={{ maxWidth: 520 }}>
              Playful silhouettes, premium fabrics, and trend-forward outfits for every little adventure.
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
              <RouterLink to="/products">
                <AppButton color="secondary">Shop Now</AppButton>
              </RouterLink>
              <AppButton variant="outlined" sx={{ borderColor: '#d4def2', color: '#fff' }}>
                View Offers
              </AppButton>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <img
              src="https://images.pexels.com/photos/3661550/pexels-photo-3661550.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Kids fashion hero"
              className="hero-image"
            />
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>Shop by Category</Typography>
        <Grid container spacing={2}>
          {categories.map((category) => (
            <Grid key={category.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardMedia component="img" image={category.image} height="180" alt={category.title} />
                <CardContent>
                  <Typography variant="h6">{category.title}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>Featured Products</Typography>
        <Grid container spacing={2}>
          {products.map((product) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <ProductCard product={product} onAddToCart={addToCart} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Paper className="promo-banner" sx={{ p: 3 }}>
        <div>
          <Typography variant="overline" color="#7a4d00">Limited Time</Typography>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Summer Sale Up to 40% Off</Typography>
          <Typography color="text.secondary">Refresh their wardrobe with premium picks for every season.</Typography>
        </div>
        <RouterLink to="/products">
          <AppButton color="secondary">Explore Deals</AppButton>
        </RouterLink>
      </Paper>

      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>Happy Parents</Typography>
        <Grid container spacing={2}>
          {testimonials.map((item) => (
            <Grid key={item.id} size={{ xs: 12, md: 4 }}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Avatar src={item.image} alt={item.name} sx={{ width: 56, height: 56, mb: 1 }} />
                  <Typography color="text.secondary" sx={{ mb: 1 }}>{item.text}</Typography>
                  <Typography sx={{ fontWeight: 700 }}>{item.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Stack>
  )
}
