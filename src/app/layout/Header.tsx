import { AppBar, Badge, Box, IconButton, Toolbar, Typography } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { Link as RouterLink, NavLink } from 'react-router-dom'
import { AppInput } from '../../components/shared/AppInput'
import { useCart } from '../../hooks/useCart'

export function Header() {
  const { count } = useCart()

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
        <Typography component={RouterLink} to="/" variant="h5" sx={{ textDecoration: 'none', color: 'primary.main', fontWeight: 700 }}>
          Little<span style={{ color: '#f4b400' }}>Styles</span>
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <AppInput placeholder="Search products..." />
          <IconButton component={RouterLink} to="/cart">
            <Badge badgeContent={count} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
