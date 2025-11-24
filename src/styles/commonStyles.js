export const colors = {
  primary: '#6b7280',
  primaryDark: '#374151',
  secondary: '#4caf50',
  textPrimary: '#2d3748',
  textSecondary: '#718096',
  backgroundLight: '#f9f9f9',
  backgroundGradient: '#f8f9fb',
  borderLight: '#e0e0e0',
  borderLighter: 'rgba(0, 0, 0, 0.05)',
  white: '#ffffff',
  whiteTransparent: 'rgba(255, 255, 255, 0.15)',
  whiteTransparentHover: 'rgba(255, 255, 255, 0.25)',
  error: '#d32f2f',
}

export const gradients = {
  primary: 'linear-gradient(135deg, #6b7280 0%, #374151 100%)',
  background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fb 100%)',
  cardBackground: 'linear-gradient(135deg, #f5f7fa 0%, #e5e7eb 100%)',
}

export const animations = {
  fadeIn: {
    '@keyframes fadeIn': {
      from: {
        opacity: 0,
        transform: 'translateY(10px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  },
  scaleIn: {
    '@keyframes scaleIn': {
      from: {
        opacity: 0,
        transform: 'scale(0.8)',
      },
      to: {
        opacity: 1,
        transform: 'scale(1)',
      },
    },
  },
  bounce: {
    '@keyframes bounce': {
      '0%, 20%, 50%, 80%, 100%': {
        transform: 'translateY(0)',
      },
      '40%': {
        transform: 'translateY(-20px)',
      },
      '60%': {
        transform: 'translateY(-10px)',
      },
    },
  },
}

export const iconWrapperStyle = {
  '& svg': {
    fontSize: 'inherit',
  },
}

export const searchFieldBaseStyles = {
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  borderRadius: '24px',
  '& .MuiOutlinedInput-root': {
    color: 'white',
    borderRadius: '24px',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: 'white',
      borderWidth: '2px',
    },
  },
  '& .MuiOutlinedInput-input::placeholder': {
    color: 'rgba(255, 255, 255, 0.7)',
    opacity: 1,
  },
}


