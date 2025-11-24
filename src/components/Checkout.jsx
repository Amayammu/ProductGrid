import React, { useState, useEffect } from 'react'
import {
  Typography,
  TextField,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Divider,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import PaymentIcon from '@mui/icons-material/Payment'
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import {
  StyledDialog,
  StyledDialogTitle,
  DialogTitleContent,
  DialogCloseButton,
  StyledDialogContent,
  StyledDialogActions,
  ActionsContent,
  RightActions,
  CheckoutStep,
  StepTitle,
  PaymentOptions,
  PaymentDemo,
  SecureIcon,
  DemoCards,
  CardChip,
  OrderSummarySection,
  InfoBox,
  SummaryItem,
  FinalTotals,
  TotalLine,
  FreeShippingText,
  SuccessContent,
  SuccessIcon,
  SuccessTitle,
  SuccessMessage,
  BackButton,
} from '../styles/Checkout.styles'

const Checkout = ({ 
  isOpen, 
  onClose, 
  checkoutItems, 
  checkoutTotal, 
  onComplete,
  onCartClose 
}) => {
  const [activeStep, setActiveStep] = useState(0)
  const [orderSuccess, setOrderSuccess] = useState(false)
  
  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
  })

  const steps = ['Shipping Details', 'Payment', 'Confirmation']
  
  // Calculate totals
  const subtotal = checkoutTotal
  const shippingCost = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const finalTotal = subtotal + shippingCost + tax

  // Reset checkout state when dialog opens
  useEffect(() => {
    if (isOpen) {
      setActiveStep(0)
      setOrderSuccess(false)
    }
  }, [isOpen])

  const handleClose = () => {
    onClose()
    setOrderSuccess(false)
    setActiveStep(0)
    setShippingInfo({
      fullName: '',
      email: '',
      address: '',
      city: '',
      zipCode: '',
      phone: '',
    })
  }

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      // Complete order
      setOrderSuccess(true)
      setTimeout(() => {
        onComplete()
        handleClose()
        if (onCartClose) {
          onCartClose()
        }
      }, 3000)
    } else {
      setActiveStep((prevStep) => prevStep + 1)
    }
  }

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1)
  }

  const handleShippingChange = (field) => (event) => {
    setShippingInfo({ ...shippingInfo, [field]: event.target.value })
  }

  const isStepValid = () => {
    if (activeStep === 0) {
      return shippingInfo.fullName && shippingInfo.email && shippingInfo.address && 
             shippingInfo.city && shippingInfo.zipCode && shippingInfo.phone
    }
    return true
  }

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <CheckoutStep>
            <StepTitle>
              <Typography variant="h6" gutterBottom>
                <LocalShippingIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Shipping Information
              </Typography>
            </StepTitle>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={shippingInfo.fullName}
                  onChange={handleShippingChange('fullName')}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={shippingInfo.email}
                  onChange={handleShippingChange('email')}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Street Address"
                  value={shippingInfo.address}
                  onChange={handleShippingChange('address')}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  value={shippingInfo.city}
                  onChange={handleShippingChange('city')}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ZIP Code"
                  value={shippingInfo.zipCode}
                  onChange={handleShippingChange('zipCode')}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={shippingInfo.phone}
                  onChange={handleShippingChange('phone')}
                  required
                />
              </Grid>
            </Grid>
          </CheckoutStep>
        )
      case 1:
        return (
          <CheckoutStep>
            <StepTitle>
              <Typography variant="h6" gutterBottom>
                <PaymentIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Payment Method
              </Typography>
            </StepTitle>
            <PaymentOptions>
              <PaymentDemo>
                <SecureIcon>
                  <VerifiedUserIcon />
                </SecureIcon>
                <Typography variant="body1" gutterBottom>
                  <strong>Secure Payment Gateway</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  This is a demonstration checkout. In a real application, you would integrate 
                  with payment processors like Stripe, PayPal, or Square.
                </Typography>
                <DemoCards>
                  <CardChip label="💳 Visa" />
                  <CardChip label="💳 Mastercard" />
                  <CardChip label="💳 RuPay" />
                  <CardChip label="💳 PayPal" />
                </DemoCards>
              </PaymentDemo>
            </PaymentOptions>
          </CheckoutStep>
        )
      case 2:
        return (
          <CheckoutStep>
            <StepTitle>
              <Typography variant="h6" gutterBottom>
                Order Summary
              </Typography>
            </StepTitle>
            <OrderSummarySection>
              <Typography variant="subtitle2" gutterBottom>
                Shipping To:
              </Typography>
              <InfoBox sx={{ mb: 2 }}>
                <Typography variant="body2">{shippingInfo.fullName}</Typography>
                <Typography variant="body2">{shippingInfo.address}</Typography>
                <Typography variant="body2">
                  {shippingInfo.city}, {shippingInfo.zipCode}
                </Typography>
                <Typography variant="body2">{shippingInfo.phone}</Typography>
                <Typography variant="body2">{shippingInfo.email}</Typography>
              </InfoBox>

              <Typography variant="subtitle2" gutterBottom>
                Order Details:
              </Typography>
              <InfoBox sx={{ mb: 2 }}>
                {checkoutItems.map((item) => (
                  <SummaryItem key={item.id}>
                    <Typography variant="body2">
                      {item.name} x {item.quantity}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#374151' }}>
                      ₹{Math.round(item.price * item.quantity)}
                    </Typography>
                  </SummaryItem>
                ))}
              </InfoBox>

              <Divider sx={{ my: 2 }} />

              <FinalTotals>
                <TotalLine>
                  <Typography variant="body2">Subtotal:</Typography>
                  <Typography variant="body2" sx={{ color: '#374151' }}>₹{Math.round(subtotal)}</Typography>
                </TotalLine>
                <TotalLine>
                  <Typography variant="body2">Shipping:</Typography>
                  {shippingCost === 0 ? (
                    <FreeShippingText>
                      <Typography variant="body2">FREE</Typography>
                    </FreeShippingText>
                  ) : (
                    <Typography variant="body2" sx={{ color: '#374151' }}>₹{Math.round(shippingCost)}</Typography>
                  )}
                </TotalLine>
                <TotalLine>
                  <Typography variant="body2">Tax (8%):</Typography>
                  <Typography variant="body2" sx={{ color: '#374151' }}>₹{Math.round(tax)}</Typography>
                </TotalLine>
                <Divider sx={{ my: 1 }} />
                <TotalLine className="final">
                  <Typography variant="h6">Total:</Typography>
                  <Typography variant="h6" sx={{ color: '#374151' }}>
                    ₹{Math.round(finalTotal)}
                  </Typography>
                </TotalLine>
              </FinalTotals>
            </OrderSummarySection>
          </CheckoutStep>
        )
      default:
        return null
    }
  }

  return (
    <StyledDialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      {orderSuccess ? (
        <SuccessContent>
          <SuccessIcon>
            <CheckCircleIcon />
          </SuccessIcon>
          <SuccessTitle>
            <Typography variant="h4">
              Order Placed Successfully! 🎉
            </Typography>
          </SuccessTitle>
          <SuccessMessage>
            <Typography variant="body1" color="text.secondary">
              Thank you for your purchase! Your order has been confirmed.
            </Typography>
          </SuccessMessage>
          <Typography variant="body2" color="text.secondary">
            Order Total: <strong style={{ color: '#374151' }}>₹{Math.round(finalTotal)}</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            A confirmation email has been sent to {shippingInfo.email}
          </Typography>
        </SuccessContent>
      ) : (
        <>
          <StyledDialogTitle>
            <DialogTitleContent>
              <ShoppingCartCheckoutIcon sx={{ mr: 1 }} />
              <Typography variant="h5" component="span">
                Checkout
              </Typography>
            </DialogTitleContent>
            <DialogCloseButton onClick={handleClose}>
              <CloseIcon />
            </DialogCloseButton>
          </StyledDialogTitle>

          <StyledDialogContent>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {renderStepContent()}
          </StyledDialogContent>

          <StyledDialogActions>
            <ActionsContent>
              <BackButton
                onClick={handleBack}
                disabled={activeStep === 0}
              >
                Back
              </BackButton>
              <RightActions>
                <BackButton onClick={handleClose}>
                  Cancel
                </BackButton>
                <BackButton
                  variant="contained"
                  onClick={handleNext}
                  disabled={!isStepValid()}
                >
                  {activeStep === steps.length - 1 ? 'Place Order' : 'Next'}
                </BackButton>
              </RightActions>
            </ActionsContent>
          </StyledDialogActions>
        </>
      )}
    </StyledDialog>
  )
}

export default Checkout

