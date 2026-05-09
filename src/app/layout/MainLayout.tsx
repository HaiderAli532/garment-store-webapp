import { Container } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function MainLayout() {
  return (
    <>
      <Header />
      <Container sx={{ py: 3 }}>
        <Outlet />
      </Container>
      <Footer />
    </>
  )
}
