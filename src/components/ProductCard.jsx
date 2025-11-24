import React from 'react'
import { Typography, Rating } from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import FlashOnIcon from '@mui/icons-material/FlashOn'
import {
  StyledCard,
  StyledCardMedia,
  StyledCardContent,
  ProductHeader,
  ProductName,
  ProductCategory,
  ProductDescription,
  ProductRating,
  ProductFooter,
  ProductPrice,
  ProductActions,
  AddToCartButton,
  BuyNowButton,
} from '../styles/ProductCard.styles'

/**
 * ProductCard Component - Displays individual product information
 * 
 * PERFORMANCE OPTIMIZATION: React.memo
 * - Wrapped with React.memo to prevent unnecessary re-renders
 * - Only re-renders if props (product or onAddToCart) change
 * - When parent ProductGrid re-renders due to filter changes, 
 *   cards that remain visible won't re-render unless their props change
 * - This is especially beneficial with large product lists
 */
const ProductCard = React.memo(({ product, onAddToCart, onBuyNow }) => {
  return (
    <StyledCard>
      <StyledCardMedia
        component="img"
        height="240"
        image={product.image}
        alt={product.name}
      />
      <StyledCardContent>
        <ProductHeader>
          <ProductName>
            <Typography gutterBottom variant="h6" component="div">
              {product.name}
            </Typography>
          </ProductName>
          <ProductCategory 
            label={product.category} 
            size="small" 
            color="primary"
          />
        </ProductHeader>
        
        <ProductDescription>
          <Typography variant="body2" color="text.secondary">
            {product.description}
          </Typography>
        </ProductDescription>
        
        <ProductRating>
          <Rating 
            value={product.rating || 0} 
            readOnly 
            precision={0.5}
            size="small"
            sx={{
              '& .MuiRating-iconFilled': {
                color: '#fbbf24', // Gold/amber color for filled stars
              },
              '& .MuiRating-iconEmpty': {
                color: '#d1d5db', // Light grey for empty stars
              },
            }}
          />
          {product.rating && (
            <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
              ({product.rating})
            </Typography>
          )}
        </ProductRating>
        
        <ProductFooter>
          <ProductPrice>
            <Typography variant="h5" sx={{ color: '#374151' }}>
              ₹{Math.round(product.price)}
            </Typography>
          </ProductPrice>
          <ProductActions>
            <AddToCartButton
              variant="outlined"
              startIcon={<AddShoppingCartIcon />}
              onClick={() => onAddToCart(product)}
              size="small"
            >
              Add to Cart
            </AddToCartButton>
            <BuyNowButton
              variant="contained"
              startIcon={<FlashOnIcon />}
              onClick={() => onBuyNow(product)}
              size="small"
              color="success"
            >
              Buy Now
            </BuyNowButton>
          </ProductActions>
        </ProductFooter>
      </StyledCardContent>
    </StyledCard>
  )
})

// Display name for debugging purposes
ProductCard.displayName = 'ProductCard'

export default ProductCard

