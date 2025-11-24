import { styled } from '@mui/material/styles'
import { Card, CardMedia, CardContent, Box, Button, Chip } from '@mui/material'
import { colors, gradients } from './commonStyles'

export const StyledCard = styled(Card)({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  borderRadius: '16px',
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  border: `1px solid ${colors.borderLighter}`,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 32px rgba(107, 114, 128, 0.2)',
    borderColor: 'rgba(107, 114, 128, 0.1)',
  },
})

export const StyledCardMedia = styled(CardMedia)({
  objectFit: 'cover',
  background: gradients.cardBackground,
})

export const StyledCardContent = styled(CardContent)({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '20px',
})

export const ProductHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '8px',
})

export const ProductName = styled('div')({
  fontWeight: 600,
  lineHeight: 1.3,
  marginBottom: 0,
  flex: 1,
  fontSize: '1.25rem',
})

export const ProductCategory = styled(Chip)({
  fontSize: '0.7rem',
  height: '24px',
  fontWeight: 500,
})

export const ProductDescription = styled('div')({
  flex: 1,
  lineHeight: 1.6,
  margin: '8px 0',
  fontSize: '0.875rem',
})

export const ProductRating = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  marginTop: '8px',
  marginBottom: '4px',
})

export const ProductFooter = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  marginTop: 'auto',
  paddingTop: '12px',
  borderTop: `1px solid ${colors.borderLight}`,
})

export const ProductPrice = styled('div')({
  fontWeight: 700,
  margin: 0,
  textAlign: 'center',
  fontSize: '1.5rem',
})

export const ProductActions = styled(Box)({
  display: 'flex',
  gap: '8px',
  width: '100%',
})

export const AddToCartButton = styled(Button)({
  borderRadius: '8px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '8px 12px',
  transition: 'all 0.3s ease',
  flex: 1,
  fontSize: '0.85rem',
  boxShadow: 'none',
  border: `2px solid ${colors.primary}`,
  '&:hover': {
    backgroundColor: 'rgba(107, 114, 128, 0.08)',
    transform: 'translateY(-2px)',
  },
})

export const BuyNowButton = styled(Button)({
  borderRadius: '8px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '8px 12px',
  transition: 'all 0.3s ease',
  flex: 1,
  fontSize: '0.85rem',
  boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
  '&:hover': {
    boxShadow: '0 6px 16px rgba(46, 125, 50, 0.4)',
    transform: 'translateY(-2px)',
  },
})

