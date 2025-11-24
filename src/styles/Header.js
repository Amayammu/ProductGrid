import { styled } from '@mui/material/styles'
import { Box, Select, MenuItem } from '@mui/material'

export const HeaderControlsBox = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 2,
})

export const StyledSelect = styled(Select)(({ theme }) => ({
  borderRadius: '6px',
  backgroundColor: 'white',
  fontSize: '0.875rem',
  height: '32px',
  '& .MuiSelect-select': {
    padding: '6px 32px 6px 12px',
    fontSize: '0.875rem',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(0, 0, 0, 0.23)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(0, 0, 0, 0.87)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
  },
}))

export const StyledMenuItem = styled(MenuItem)({
  fontSize: '0.875rem',
  py: 0.75,
})

