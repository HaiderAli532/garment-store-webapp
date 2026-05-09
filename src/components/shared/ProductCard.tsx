import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import type { Product } from '../../types/product'
import { formatUSD } from '../../utils/currency'
import { RatingStars } from './RatingStars'
import { AppButton } from './AppButton'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card sx={{ borderRadius: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia component="img" image={product.image} height="240" alt={product.name} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6">{product.name}</Typography>
        <Typography color="primary" sx={{ fontWeight: 700 }}>{formatUSD(product.price)}</Typography>
        <Typography color="secondary.main"><RatingStars rating={product.rating} /></Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <AppButton onClick={() => onAddToCart(product)}>Add to Cart</AppButton>
        <RouterLink to={`/products/${product.id}`}>
          <AppButton variant="outlined">View</AppButton>
        </RouterLink>
      </CardActions>
    </Card>
  )
}
