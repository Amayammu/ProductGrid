import React, { useState } from 'react'
import {
  Typography,
  Box,
  Container,
  InputAdornment,
  MenuItem,
} from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import StorefrontIcon from '@mui/icons-material/Storefront'
import SearchIcon from '@mui/icons-material/Search'
import MenuIcon from '@mui/icons-material/Menu'
import CategoryIcon from '@mui/icons-material/Category'
import { useCart } from '../context/CartContext'
import Cart from './Cart'
import {
  StyledAppBar,
  StyledToolbar,
  BrandSection,
  BrandIcon,
  BrandText,
  BrandName,
  BrandTagline,
  SearchSection,
  NavSearchField,
  SearchIcon as StyledSearchIcon,
  NavLinks,
  NavButton,
  CartIconButton,
  StyledBadge,
  StyledMenu,
  ActiveChip,
  MobileSearch,
  MobileSearchField,
  MobileMenuSection,
  MobileMenuButton,
  DesktopOnly,
  MobileOnly,
} from '../styles/Navigation.styles'

const Navigation = ({ onSearch, onCategoryFilter, selectedCategory }) => {
  const [cartOpen, setCartOpen] = useState(false)
  const [categoryMenuAnchor, setCategoryMenuAnchor] = useState(null)
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const { cartCount } = useCart()

  const categories = ['All', 'Electronics', 'Home', 'Fitness', 'Accessories']

  const handleCartOpen = () => {
    setCartOpen(true)
  }

  const handleCartClose = () => {
    setCartOpen(false)
  }

  const handleCategoryMenuOpen = (event) => {
    setCategoryMenuAnchor(event.currentTarget)
  }

  const handleCategoryMenuClose = () => {
    setCategoryMenuAnchor(null)
  }

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget)
  }

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null)
  }

  const handleCategorySelect = (category) => {
    onCategoryFilter(category)
    handleCategoryMenuClose()
    handleMobileMenuClose()
  }

  const handleSearchChange = (event) => {
    const value = event.target.value
    setSearchValue(value)
    onSearch(value)
  }

  return (
    <>
      <StyledAppBar position="sticky" elevation={0}>
        <Container maxWidth="xl">
          <StyledToolbar>
            {/* Logo & Brand */}
            <BrandSection>
              <BrandIcon>
                <StorefrontIcon />
              </BrandIcon>
              <BrandText>
                <BrandName>
                  <Typography variant="h6" component="span">
                    ShopHub
                  </Typography>
                </BrandName>
                <BrandTagline>
                  <Typography variant="caption" component="span">
                    Premium Products
                  </Typography>
                </BrandTagline>
              </BrandText>
            </BrandSection>

            {/* Desktop Search Bar */}
            <DesktopOnly>
              <SearchSection>
                <NavSearchField
                  placeholder="Search products, categories..."
                  variant="outlined"
                  size="small"
                  value={searchValue}
                  onChange={handleSearchChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <StyledSearchIcon>
                          <SearchIcon />
                        </StyledSearchIcon>
                      </InputAdornment>
                    ),
                  }}
                />
              </SearchSection>
            </DesktopOnly>

            {/* Desktop Navigation Links */}
            <DesktopOnly>
              <NavLinks>
                <NavButton
                  startIcon={<CategoryIcon />}
                  onClick={handleCategoryMenuOpen}
                >
                  Categories
                </NavButton>
                
                <StyledMenu
                  anchorEl={categoryMenuAnchor}
                  open={Boolean(categoryMenuAnchor)}
                  onClose={handleCategoryMenuClose}
                >
                  {categories.map((category) => (
                    <MenuItem
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      selected={selectedCategory === category}
                    >
                      {category}
                      {selectedCategory === category && (
                        <ActiveChip label="Active" size="small" color="primary" />
                      )}
                    </MenuItem>
                  ))}
                </StyledMenu>

                <CartIconButton
                  onClick={handleCartOpen}
                  title="Shopping Cart"
                >
                  <StyledBadge badgeContent={cartCount} color="error">
                    <ShoppingCartIcon />
                  </StyledBadge>
                </CartIconButton>
              </NavLinks>
            </DesktopOnly>

            {/* Mobile Menu Button */}
            <MobileOnly>
              <MobileMenuSection>
                <CartIconButton
                  onClick={handleCartOpen}
                  sx={{ marginLeft: '0 !important' }}
                >
                  <StyledBadge badgeContent={cartCount} color="error">
                    <ShoppingCartIcon />
                  </StyledBadge>
                </CartIconButton>
                
                <MobileMenuButton
                  onClick={handleMobileMenuOpen}
                >
                  <MenuIcon />
                </MobileMenuButton>

                <StyledMenu
                  anchorEl={mobileMenuAnchor}
                  open={Boolean(mobileMenuAnchor)}
                  onClose={handleMobileMenuClose}
                >
                  <MenuItem disabled>
                    <Typography variant="subtitle2">Categories</Typography>
                  </MenuItem>
                  {categories.map((category) => (
                    <MenuItem
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      selected={selectedCategory === category}
                    >
                      {category}
                    </MenuItem>
                  ))}
                </StyledMenu>
              </MobileMenuSection>
            </MobileOnly>
          </StyledToolbar>

          {/* Mobile Search Bar */}
          <MobileOnly>
            <MobileSearch>
              <MobileSearchField
                placeholder="Search products..."
                variant="outlined"
                size="small"
                fullWidth
                value={searchValue}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <StyledSearchIcon>
                        <SearchIcon />
                      </StyledSearchIcon>
                    </InputAdornment>
                  ),
                }}
              />
            </MobileSearch>
          </MobileOnly>
        </Container>
      </StyledAppBar>

      <Cart open={cartOpen} onClose={handleCartClose} />
    </>
  )
}

export default Navigation

