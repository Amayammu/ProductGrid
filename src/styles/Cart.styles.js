import { styled } from '@mui/material/styles'
import { Drawer, Box, IconButton, List, ListItem, Avatar, Button, Badge } from '@mui/material'
import { gradients, colors, iconWrapperStyle } from './commonStyles'

export const StyledDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    width: '450px',
    maxWidth: '90vw',
    '@media (max-width: 600px)': {
      width: '100vw',
    },
  },
})

export const CartContainer = styled(Box)({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: gradients.background,
})

export const CartHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '24px',
  background: gradients.primary,
  color: 'white',
})

export const CartHeaderContent = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flex: 1,
})

export const CartIcon = styled('div')({
  fontSize: '32px',
  ...iconWrapperStyle,
})

export const CartTitle = styled('div')({
  fontWeight: 700,
  color: 'white',
  flex: 1,
  fontSize: '1.5rem',
})

export const CartBadge = styled(Badge)({
  marginRight: '12px',
})

export const CartBadgePlaceholder = styled(Box)({
  width: '24px',
  height: '24px',
})

export const CloseButton = styled(IconButton)({
  color: 'white',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
})

export const CartItemsContainer = styled(Box)({
  flex: 1,
  overflowY: 'auto',
  padding: '16px 0',
  '&::-webkit-scrollbar': {
    width: '8px',
  },
  '&::-webkit-scrollbar-track': {
    background: '#f1f1f1',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#c0c0c0',
    borderRadius: '4px',
    '&:hover': {
      background: '#a0a0a0',
    },
  },
})

export const EmptyCart = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
  padding: '40px 20px',
  textAlign: 'center',
})

export const EmptyCartIcon = styled('div')({
  fontSize: '80px',
  color: '#d0d0d0',
  marginBottom: '16px',
  ...iconWrapperStyle,
})

export const CartItemsList = styled(List)({
  padding: '0',
})

export const CartItem = styled(ListItem)(({ theme }) => ({
  padding: '16px 24px',
  alignItems: 'flex-start',
  transition: 'background-color 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(107, 114, 128, 0.04)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '12px 16px',
  },
}))

export const CartItemImage = styled(Avatar)(({ theme }) => ({
  width: '64px',
  height: '64px',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  [theme.breakpoints.down('sm')]: {
    width: '56px',
    height: '56px',
  },
}))

export const CartItemName = styled('div')({
  fontWeight: 600,
  marginBottom: '4px',
  lineHeight: 1.3,
})

export const CartItemPrice = styled('div')({
  fontWeight: 500,
  marginTop: '4px',
})

export const CartItemActions = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '8px',
  marginLeft: '16px',
})

export const QuantityControls = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  background: '#f0f0f0',
  borderRadius: '20px',
  padding: '4px',
})

export const QuantityButton = styled(IconButton)({
  backgroundColor: 'white',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  width: '28px',
  height: '28px',
  '&:hover': {
    backgroundColor: colors.primary,
    color: 'white',
  },
})

export const QuantityDisplay = styled('div')({
  minWidth: '24px',
  textAlign: 'center',
  fontWeight: 600,
  fontSize: '0.95rem',
})

export const CartItemTotal = styled('div')({
  fontWeight: 700,
  color: colors.primary,
  minWidth: '70px',
  textAlign: 'right',
})

export const RemoveButton = styled(IconButton)({
  marginTop: '4px',
  '&:hover': {
    backgroundColor: 'rgba(211, 47, 47, 0.08)',
  },
})

export const CartFooter = styled(Box)({
  borderTop: '2px solid #e0e0e0',
  padding: '24px',
  background: 'white',
  boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.05)',
})

export const CartSummary = styled(Box)({
  marginBottom: '20px',
})

export const SummaryRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px',
})

export const SummaryDivider = styled('div')({
  margin: '12px 0',
  height: '1px',
  backgroundColor: '#e0e0e0',
})

export const TotalRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '0',
  paddingTop: '8px',
  '& h6': {
    fontWeight: 700,
  },
})

export const CheckoutButton = styled(Button)({
  marginBottom: '12px',
  padding: '14px',
  fontSize: '1rem',
  fontWeight: 600,
  textTransform: 'none',
  borderRadius: '12px',
  background: gradients.primary,
  boxShadow: '0 4px 15px rgba(107, 114, 128, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 6px 20px rgba(107, 114, 128, 0.5)',
    transform: 'translateY(-2px)',
  },
})

export const ClearButton = styled(Button)({
  textTransform: 'none',
  fontWeight: 500,
  borderRadius: '8px',
  borderColor: '#d0d0d0',
  color: '#666',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
    borderColor: '#999',
  },
})

