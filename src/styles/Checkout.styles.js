import { styled } from '@mui/material/styles'
import { Dialog, DialogTitle, DialogContent, DialogActions, Box, IconButton, Button, Chip } from '@mui/material'
import { gradients, colors, animations, iconWrapperStyle } from './commonStyles'

export const StyledDialog = styled(Dialog)({
  '& .MuiDialog-paper': {
    borderRadius: '12px',
  },
})

export const StyledDialogTitle = styled(DialogTitle)({
  background: gradients.primary,
  color: 'white',
  padding: '20px 24px',
  position: 'relative',
})

export const DialogTitleContent = styled(Box)({
  display: 'flex',
  alignItems: 'center',
})

export const DialogCloseButton = styled(IconButton)({
  position: 'absolute',
  right: '8px',
  top: '8px',
  color: 'white',
})

export const StyledDialogContent = styled(DialogContent)({
  padding: '24px',
  minHeight: '400px',
  '@media (max-width: 600px)': {
    padding: '16px',
    minHeight: '300px',
  },
})

export const StyledDialogActions = styled(DialogActions)({
  padding: '16px 24px',
  backgroundColor: '#f5f5f5',
})

export const ActionsContent = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column-reverse',
    gap: '8px',
  },
}))

export const RightActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '8px',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    flexDirection: 'column-reverse',
    '& button': {
      width: '100%',
    },
  },
}))

export const CheckoutStep = styled(Box)({
  animation: 'fadeIn 0.3s ease-in',
  ...animations.fadeIn,
})

export const StepTitle = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  color: '#333',
  marginBottom: '24px',
})

export const PaymentOptions = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

export const PaymentDemo = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: '32px',
  background: gradients.cardBackground,
  borderRadius: '12px',
  [theme.breakpoints.down('sm')]: {
    padding: '24px 16px',
  },
}))

export const SecureIcon = styled('div')({
  fontSize: '48px',
  color: colors.secondary,
  marginBottom: '16px',
  ...iconWrapperStyle,
})

export const DemoCards = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  gap: '8px',
  flexWrap: 'wrap',
  marginTop: '16px',
})

export const CardChip = styled(Chip)({
  fontSize: '14px',
})

export const OrderSummarySection = styled(Box)({
  padding: 0,
})

export const InfoBox = styled(Box)({
  backgroundColor: colors.backgroundLight,
  padding: '16px',
  borderRadius: '8px',
  borderLeft: `4px solid ${colors.primary}`,
  marginBottom: '16px',
})

export const SummaryItem = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '8px 0',
  borderBottom: '1px solid #e0e0e0',
  '&:last-child': {
    borderBottom: 'none',
  },
})

export const FinalTotals = styled(Box)({
  padding: '16px',
  backgroundColor: colors.backgroundLight,
  borderRadius: '8px',
})

export const TotalLine = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 0',
  '&.final': {
    paddingTop: '16px',
  },
})

export const FreeShippingText = styled('span')({
  color: colors.secondary,
  fontWeight: 'bold',
})

export const SuccessContent = styled(Box)(({ theme }) => ({
  padding: '60px 40px',
  textAlign: 'center',
  animation: 'scaleIn 0.5s ease-out',
  ...animations.scaleIn,
  [theme.breakpoints.down('sm')]: {
    padding: '40px 20px',
  },
}))

export const SuccessIcon = styled('div')(({ theme }) => ({
  fontSize: '100px',
  color: colors.secondary,
  marginBottom: '24px',
  animation: 'bounce 0.6s ease-in-out',
  ...iconWrapperStyle,
  ...animations.bounce,
  [theme.breakpoints.down('sm')]: {
    fontSize: '80px',
  },
}))

export const SuccessTitle = styled('div')(({ theme }) => ({
  color: '#333',
  marginBottom: '16px',
  fontWeight: 600,
  fontSize: '2.125rem',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
  },
}))

export const SuccessMessage = styled('div')({
  marginBottom: '24px',
})

export const BackButton = styled(Button)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
}))

