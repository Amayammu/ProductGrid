import { styled } from '@mui/material/styles'
import { AppBar, Toolbar, Box, TextField, Button, IconButton, Menu, Chip, Badge } from '@mui/material'
import { colors, iconWrapperStyle, searchFieldBaseStyles } from './commonStyles'

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: colors.primaryDark,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
}))

export const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 0',
  minHeight: '70px',
})

export const BrandSection = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  cursor: 'pointer',
  transition: 'opacity 0.3s ease',
  minWidth: '180px',
  '&:hover': {
    opacity: 0.9,
  },
})

export const BrandIcon = styled('div')({
  fontSize: '36px',
  color: 'white',
  ...iconWrapperStyle,
})

export const BrandText = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
})

export const BrandName = styled('div')(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1.5rem',
  letterSpacing: '0.5px',
  color: 'white',
  lineHeight: 1.2,
}))

export const BrandTagline = styled('div')({
  fontSize: '0.7rem',
  color: 'rgba(255, 255, 255, 0.85)',
  letterSpacing: '1px',
  textTransform: 'uppercase',
  fontWeight: 500,
})

export const SearchSection = styled(Box)({
  flex: 1,
  maxWidth: '500px',
  margin: '0 32px',
})

export const NavSearchField = styled(TextField)({
  width: '100%',
  transition: 'all 0.3s ease',
  ...searchFieldBaseStyles,
  '& .MuiOutlinedInput-root.Mui-focused': {
    background: 'rgba(255, 255, 255, 0.25)',
  },
})

export const SearchIcon = styled('div')({
  color: 'rgba(255, 255, 255, 0.8)',
  display: 'flex',
  alignItems: 'center',
})

export const NavLinks = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

export const NavButton = styled(Button)({
  color: 'white',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.95rem',
  padding: '8px 16px',
  borderRadius: '20px',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
})

export const CartIconButton = styled(IconButton)({
  color: 'white',
  transition: 'all 0.3s ease',
  padding: '10px',
  marginLeft: '8px',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: 'scale(1.1)',
  },
})

export const StyledBadge = styled(Badge)({
  '& .MuiBadge-badge': {
    fontWeight: 700,
    fontSize: '0.65rem',
    minWidth: '18px',
    height: '18px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
  },
})

export const StyledMenu = styled(Menu)({
  '& .MuiPaper-root': {
    marginTop: '8px',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
    minWidth: '200px',
  },
})

export const ActiveChip = styled(Chip)({
  marginLeft: 'auto',
})

export const MobileSearch = styled(Box)({
  padding: '12px 0',
  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
})

export const MobileSearchField = styled(TextField)(searchFieldBaseStyles)

export const MobileMenuSection = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
})

export const MobileMenuButton = styled(IconButton)({
  color: 'white',
})

export const DesktopOnly = styled(Box)(({ theme }) => ({
  display: 'flex',
  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}))

export const MobileOnly = styled(Box)(({ theme }) => ({
  display: 'none',
  [theme.breakpoints.down('md')]: {
    display: 'flex',
  },
}))

