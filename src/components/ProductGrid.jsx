import React, { useState, useMemo, useCallback } from 'react'
import {
  Grid,
  Typography,
  Box,
  Snackbar,
  Alert,
} from '@mui/material'
import ProductCard from './ProductCard'
import Navigation from './Navigation'
import Header from './Header'
import { useCart } from '../context/CartContext'
import {
  StyledContainer,
  ProductsGrid,
  NoResults,
} from '../styles/ProductGrid.styles'

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 1200,
    category: 'Electronics',
    description: 'Premium noise-canceling wireless headphones with 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 2300,
    category: 'Electronics',
    description: 'Fitness tracking smartwatch with heart rate monitor and GPS.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Coffee Maker',
    price: 1600,
    category: 'Home',
    description: 'Programmable coffee maker with thermal carafe and auto-brew feature.',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop',
    rating: 4.2,
  },
  {
    id: 4,
    name: 'Yoga Mat',
    price: 250,
    category: 'Fitness',
    description: 'Non-slip eco-friendly yoga mat with carrying strap.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop',
    rating: 4.0,
  },
  {
    id: 5,
    name: 'Laptop Backpack',
    price: 650,
    category: 'Accessories',
    description: 'Water-resistant laptop backpack with USB charging port.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 460,
    category: 'Home',
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop',
    rating: 3.2,
  },
  {
    id: 7,
    name: 'Running Shoes',
    price: 2400,
    category: 'Fitness',
    description: 'Lightweight running shoes with responsive cushioning.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    rating: 4.7,
  },
  {
    id: 8,
    name: 'Bluetooth Speaker',
    price: 1800,
    category: 'Electronics',
    description: 'Portable waterproof Bluetooth speaker with 12-hour playtime.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
    rating: 4.4,
  },
  {
    id: 9,
    name: 'Water Bottle',
    price: 550,
    category: 'Fitness',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
    rating: 4.1,
  },
  {
    id: 10,
    name: 'Phone Stand',
    price: 300,
    category: 'Accessories',
    description: 'Adjustable phone stand compatible with all smartphone models.',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop',
    rating: 3.9,
  },
  {
    id: 11,
    name: 'Wireless Mouse',
    price: 205,
    category: 'Electronics',
    description: 'Ergonomic wireless mouse with precision tracking.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
    rating: 4.5,
  },
  {
    id: 12,
    name: 'Throw Pillow',
    price: 230,
    category: 'Home',
    description: 'Decorative throw pillow with premium cotton cover.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=300&fit=crop',
    rating: 4.2,
  },
]

const ProductGrid = () => {
  const [products] = useState(INITIAL_PRODUCTS)
  const [filterText, setFilterText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('Featured')
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [addedProduct, setAddedProduct] = useState(null)
  const { addToCart, buyNow } = useCart()

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    if (filterText.trim()) {
      const searchTerm = filterText.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm)
      )
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'Price: Low to High':
          return a.price - b.price
        case 'Price: High to Low':
          return b.price - a.price
        case 'Avg. Customer Review':
          return (b.rating || 0) - (a.rating || 0)
        case 'Featured':
        default:
          return 0
      }
    })

    return sorted
  }, [products, filterText, selectedCategory, sortBy])
    
  const handleAddToCart = useCallback((product) => {
    addToCart(product)
    setAddedProduct(product)
    setSnackbarOpen(true)
  }, [addToCart])

  const handleBuyNow = useCallback((product) => {
    buyNow(product)
  }, [buyNow])

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false)
  }

  const handleSearch = (searchText) => {
    setFilterText(searchText)
  }

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category)
  }

  return (
    <>
      <Navigation 
        onSearch={handleSearch} 
        onCategoryFilter={handleCategoryFilter}
        selectedCategory={selectedCategory}
      />
      <StyledContainer maxWidth="xl">
        <Header
          selectedCategory={selectedCategory}
          filterText={filterText}
          productsCount={filteredProducts.length}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onCategoryFilterClear={() => setSelectedCategory('All')}
          onFilterTextClear={() => setFilterText('')}
        />

        <ProductsGrid container spacing={3}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard 
                  product={product} 
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                />
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <NoResults>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No products found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {filterText || selectedCategory !== 'All' 
                    ? 'Try adjusting your filters or search terms'
                    : 'No products available'}
                </Typography>
              </NoResults>
            </Grid>
          )}
        </ProductsGrid>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
          >
            {addedProduct?.name} added to cart!
          </Alert>
        </Snackbar>
      </StyledContainer>
    </>
  )
}

export default ProductGrid

