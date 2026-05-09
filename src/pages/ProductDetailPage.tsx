import { Box, Chip, Grid, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import { AppButton } from '../components/shared/AppButton'
import { RatingStars } from '../components/shared/RatingStars'
import { formatUSD } from '../utils/currency'

export function ProductDetailPage() {
  const { productId } = useParams()
  const { addToCart } = useCart()

  const product = useMemo(() => products.find((item) => item.id === productId) ?? products[0], [productId])
  const [selectedImage, setSelectedImage] = useState(product.images?.[0] ?? product.image)

  return (
    <Stack spacing={3}>
      <Box className="hero-block hero-small">
        <Typography variant="overline" color="#ffe4aa">Product Detail</Typography>
        <Typography variant="h3" color="white" sx={{ fontWeight: 700 }}>{product.name}</Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <img src={selectedImage} alt={product.name} className="detail-main-image" />
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            {(product.images ?? [product.image]).map((image) => (
              <img
                key={image}
                src={image}
                alt={product.name}
                className={`detail-thumb ${selectedImage === image ? 'active' : ''}`}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h4">{product.name}</Typography>
          <Typography color="primary" sx={{ fontWeight: 700 }} variant="h5">{formatUSD(product.price)}</Typography>
          <Typography color="secondary.main" sx={{ mb: 2 }}><RatingStars rating={product.rating} /></Typography>
          <Typography color="text.secondary">{product.description}</Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            {['S', 'M', 'L', 'XL'].map((size) => <Chip key={size} label={size} />)}
          </Box>
          <AppButton sx={{ mt: 3 }} onClick={() => addToCart(product)}>Add to Cart</AppButton>
        </Grid>
      </Grid>
    </Stack>
  )
}
