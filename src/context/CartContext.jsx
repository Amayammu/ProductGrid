import React, { createContext, useContext, useState, useCallback, useMemo } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [checkoutItems, setCheckoutItems] = useState([])
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const addToCart = useCallback((product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const buyNow = useCallback((product, quantity = 1) => {
    setCheckoutItems([{ ...product, quantity }])
    setIsCheckoutOpen(true)
  }, [])

  const checkoutCart = useCallback(() => {
    setCheckoutItems(cartItems)
    setIsCheckoutOpen(true)
  }, [cartItems])

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false)
    setCheckoutItems([])
  }, [])

  const completeCheckout = useCallback(() => {
    if (checkoutItems.length > 0 && cartItems.length > 0) {
      const isCartCheckout = checkoutItems.every(checkoutItem => 
        cartItems.some(cartItem => cartItem.id === checkoutItem.id)
      )
      if (isCartCheckout) {
        setCartItems([])
      }
    }
    setIsCheckoutOpen(false)
    setCheckoutItems([])
  }, [checkoutItems, cartItems])
  
  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const cartCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  const checkoutTotal = useMemo(() => {
    return checkoutItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [checkoutItems])

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    buyNow,
    checkoutCart,
    checkoutItems,
    checkoutTotal,
    isCheckoutOpen,
    closeCheckout,
    completeCheckout,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

