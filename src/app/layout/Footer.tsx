import { Box, Container, Typography } from '@mui/material'

export function Footer() {
  return (
    <Box component="footer" sx={{ mt: 6, py: 4, bgcolor: '#0b2343', color: '#d7e5ff' }}>
      <Container>
        <Typography variant="h6" color="white">LittleStyles</Typography>
        <Typography variant="body2">Premium everyday fashion for little dreamers.</Typography>
      </Container>
    </Box>
  )
}
