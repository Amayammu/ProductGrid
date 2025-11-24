import { styled } from '@mui/material/styles'
import { Container, Box, Chip, Grid } from '@mui/material'
import { colors, animations } from './commonStyles'

export const StyledContainer = styled(Container)(({ theme }) => ({
  padding: '40px 20px 60px',
  minHeight: 'calc(100vh - 70px)',
  [theme.breakpoints.down('sm')]: {
    padding: '20px 10px',
  },
}))

export const PageHeader = styled(Box)({
  marginBottom: '32px',
  paddingBottom: '20px',
  borderBottom: `2px solid rgba(107, 114, 128, 0.1)`,
})

export const PageTitle = styled('div')(({ theme }) => ({
  fontWeight: 700,
  color: colors.textPrimary,
  marginBottom: '12px',
  fontSize: '2.125rem',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.75rem',
  },
}))

export const FilterInfo = styled(Box)({
  display: 'flex',
  gap: '8px',
  marginBottom: '12px',
  flexWrap: 'wrap',
})

export const FilterChip = styled(Chip)({
  fontWeight: 600,
  borderRadius: '16px',
})

export const ResultsCount = styled('div')({
  color: colors.textSecondary,
  fontWeight: 500,
  fontSize: '0.95rem',
})

export const ProductsGrid = styled(Grid)({
  marginBottom: '40px',
  '& > *': {
    animation: 'fadeIn 0.3s ease-out',
  },
  ...animations.fadeIn,
})

export const NoResults = styled(Box)({
  textAlign: 'center',
  padding: '60px 20px',
  background: 'white',
  borderRadius: '16px',
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
  border: '1px solid rgba(0, 0, 0, 0.05)',
  '& h6': {
    marginBottom: '8px',
    fontWeight: 600,
  },
})

