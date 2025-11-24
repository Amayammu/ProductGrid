import React from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { CartProvider } from './context/CartContext'
import ProductGrid from './components/ProductGrid'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6b7280',
      light: '#9ca3af',
      dark: '#4b5563',
    },
    secondary: {
      main: '#374151',
      light: '#4b5563',
      dark: '#1f2937',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d3748',
      secondary: '#718096',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '#root': {
          minHeight: '100vh',
        },
      },
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <ProductGrid />
      </CartProvider>
    </ThemeProvider>
  )
}

export default App

