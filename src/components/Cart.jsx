import React from 'react'
import {
  Typography,
  ListItemAvatar,
  ListItemText,
  Divider,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout'
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import { useCart } from '../context/CartContext'
import Checkout from './Checkout'
import {
  StyledDrawer,
  CartContainer,
  CartHeader,
  CartHeaderContent,
  CartIcon,
  CartTitle,
  CartBadge,
  CartBadgePlaceholder,
  CloseButton,
  CartItemsContainer,
  EmptyCart,
  EmptyCartIcon,
  CartItemsList,
  CartItem,
  CartItemImage,
  CartItemName,
  CartItemPrice,
  CartItemActions,
  QuantityControls,
  QuantityButton,
  QuantityDisplay,
  CartItemTotal,
  RemoveButton,
  CartFooter,
  CartSummary,
  SummaryRow,
  SummaryDivider,
  TotalRow,
  CheckoutButton,
  ClearButton,
} from '../styles/Cart.styles'

const Cart = ({ open, onClose }) => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartTotal, 
    cartCount,
    checkoutItems,
    checkoutTotal,
    isCheckoutOpen,
    closeCheckout,
    completeCheckout,
    checkoutCart
  } = useCart()

  const handleCheckout = () => {
    checkoutCart()
  }

  return (
    <>
      <StyledDrawer anchor="right" open={open} onClose={onClose}>
        <CartContainer>
          {/* Header */}
          <CartHeader>
            <CartHeaderContent>
              <CartIcon>
                <ShoppingCartCheckoutIcon />
              </CartIcon>
              <CartTitle>
                <Typography variant="h5">
                  Shopping Cart
                </Typography>
              </CartTitle>
              <CartBadge badgeContent={cartCount} color="primary">
                <CartBadgePlaceholder />
              </CartBadge>
            </CartHeaderContent>
            <CloseButton onClick={onClose}>
              <CloseIcon />
            </CloseButton>
          </CartHeader>

          <Divider />

          {/* Cart Items */}
          <CartItemsContainer>
            {cartItems.length === 0 ? (
              <EmptyCart>
                <EmptyCartIcon>
                  <ShoppingCartCheckoutIcon />
                </EmptyCartIcon>
                <Typography variant="h6" color="text.secondary">
                  Your cart is empty
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Add some products to get started!
                </Typography>
              </EmptyCart>
            ) : (
              <CartItemsList>
                {cartItems.map((item) => (
                  <React.Fragment key={item.id}>
                    <CartItem>
                      <ListItemAvatar>
                        <CartItemImage
                          src={item.image}
                          alt={item.name}
                          variant="rounded"
                        />
                      </ListItemAvatar>
                      
                      <ListItemText
                        primary={
                          <CartItemName>
                            <Typography variant="subtitle1">
                              {item.name}
                            </Typography>
                          </CartItemName>
                        }
                        secondary={
                          <CartItemPrice>
                            <Typography variant="body2" sx={{ color: '#374151' }}>
                              ₹{Math.round(item.price)} each
                            </Typography>
                          </CartItemPrice>
                        }
                      />

                      <CartItemActions>
                        <QuantityControls>
                          <QuantityButton
                            size="small"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <RemoveIcon fontSize="small" />
                          </QuantityButton>
                          
                          <QuantityDisplay>
                            <Typography variant="body1">
                              {item.quantity}
                            </Typography>
                          </QuantityDisplay>
                          
                          <QuantityButton
                            size="small"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <AddIcon fontSize="small" />
                          </QuantityButton>
                        </QuantityControls>

                        <CartItemTotal>
                          <Typography variant="subtitle1" sx={{ color: '#374151' }}>
                            ₹{Math.round(item.price * item.quantity)}
                          </Typography>
                        </CartItemTotal>

                        <RemoveButton
                          size="small"
                          onClick={() => removeFromCart(item.id)}
                          color="error"
                        >
                          <DeleteOutlineIcon />
                        </RemoveButton>
                      </CartItemActions>
                    </CartItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))}
              </CartItemsList>
            )}
          </CartItemsContainer>

          {/* Footer */}
          {cartItems.length > 0 && (
            <CartFooter>
              <CartSummary>
                <SummaryRow>
                  <Typography variant="body1">Subtotal:</Typography>
                  <Typography variant="body1" sx={{ color: '#374151' }}>₹{Math.round(cartTotal)}</Typography>
                </SummaryRow>
                <SummaryRow>
                  <Typography variant="body2" color="text.secondary">
                    Items:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {cartCount}
                  </Typography>
                </SummaryRow>
                <SummaryDivider />
                <TotalRow>
                  <Typography variant="h6">Total:</Typography>
                  <Typography variant="h6" sx={{ color: '#374151' }}>
                    ₹{Math.round(cartTotal)}
                  </Typography>
                </TotalRow>
              </CartSummary>

              <CheckoutButton
                variant="contained"
                fullWidth
                size="large"
                startIcon={<ShoppingCartCheckoutIcon />}
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </CheckoutButton>

              <ClearButton
                variant="outlined"
                fullWidth
                size="medium"
                onClick={clearCart}
              >
                Clear Cart
              </ClearButton>
            </CartFooter>
          )}
        </CartContainer>
      </StyledDrawer>

      {/* Reusable Checkout Component */}
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={closeCheckout}
        checkoutItems={checkoutItems}
        checkoutTotal={checkoutTotal}
        onComplete={completeCheckout}
        onCartClose={onClose}
      />
    </>
  )
}

export default Cart

