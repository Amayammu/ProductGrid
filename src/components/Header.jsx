import React from 'react'
import {
  Typography,
  FormControl,
} from '@mui/material'
import {
  PageHeader,
  PageTitle,
  FilterInfo,
  FilterChip,
  ResultsCount,
} from '../styles/ProductGrid.styles'
import {
  HeaderControlsBox,
  StyledSelect,
  StyledMenuItem,
} from '../styles/Header.js'

const Header = ({
  selectedCategory,
  filterText,
  productsCount,
  sortBy,
  onSortChange,
  onCategoryFilterClear,
  onFilterTextClear,
}) => {
  return (
    <PageHeader>
      <PageTitle>
        <Typography variant="h4" component="h1">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory}
        </Typography>
      </PageTitle>
      <FilterInfo>
        {selectedCategory !== 'All' && (
          <FilterChip 
            label={`Category: ${selectedCategory}`}
            onDelete={onCategoryFilterClear}
            color="primary"
          />
        )}
        {filterText && (
          <FilterChip 
            label={`Search: "${filterText}"`}
            onDelete={onFilterTextClear}
            color="secondary"
          />
        )}
      </FilterInfo>
      <HeaderControlsBox>
        <ResultsCount>
          <Typography variant="body2">
            {productsCount} {productsCount === 1 ? 'product' : 'products'} found
          </Typography>
        </ResultsCount>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <StyledSelect
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            renderValue={(value) => `Sort by: ${value}`}
          >
            <StyledMenuItem value="Featured">Featured</StyledMenuItem>
            <StyledMenuItem value="Price: Low to High">Price: Low to High</StyledMenuItem>
            <StyledMenuItem value="Price: High to Low">Price: High to Low</StyledMenuItem>
            <StyledMenuItem value="Avg. Customer Review">Avg. Customer Review</StyledMenuItem>
          </StyledSelect>
        </FormControl>
      </HeaderControlsBox>
    </PageHeader>
  )
}

export default Header

