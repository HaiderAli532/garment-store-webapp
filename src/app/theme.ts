import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  palette: {
    primary: {
      main: '#0f2d57',
    },
    secondary: {
      main: '#f4b400',
    },
    background: {
      default: '#f8fbff',
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: ['Poppins', 'Nunito', 'Arial', 'sans-serif'].join(','),
  },
})
