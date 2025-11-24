# 🛍️ ShopHub - Filterable Product Grid with Shopping Cart

A modern, performant e-commerce product grid built with React, Vite, and Material-UI.

## ✨ Features

- **🔍 Real-time Product Filtering**: Search across product names, categories, and descriptions
- **🏷️ Category Filtering**: Filter products by category (All, Electronics, Home, Fitness, Accessories)
- **📊 Sort Options**: Sort by Featured, Price (Low to High/High to Low), or Customer Reviews
- **🛒 Fully Functional Shopping Cart**: Add items, adjust quantities, remove items, and checkout
- **💳 Multi-step Checkout**: Complete checkout process with shipping, payment, and confirmation steps
- **⚡ Performance Optimized**: Implements React.memo, useMemo, and useCallback for optimal rendering
- **🎨 Professional UI Design**: Clean, modern design with Material-UI components
- **📱 Fully Responsive**: Works beautifully on mobile, tablet, and desktop
- **🎭 Smooth Animations**: Hover effects, transitions, and micro-interactions
- **🔔 User Feedback**: Toast notifications and visual feedback for user actions
- **📦 Context API**: Global cart state management with React Context
- **🎯 External Styling**: All complex styles extracted to external styled component files

## 📦 Installation

```bash
npm install
```

## 🚀 Running the Project

### Development Mode
```bash
npm run dev
```
Then open your browser to the URL shown (typically `http://localhost:5173`)

### Build for Production
```bash
npm run build
```

## 🛠️ Tech Stack

- **React 18** - UI library with latest features
- **Vite** - Fast build tool and dev server  
- **Material-UI (MUI) v5** - Professional component library
- **@emotion** - CSS-in-JS styling (peer dependency for MUI)
- **React Context API** - Global state management

## 📁 Project Structure

```
ProductCard/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       
│   │   ├── Header.jsx            
│   │   ├── ProductGrid.jsx         
│   │   ├── ProductCard.jsx       
│   │   ├── Cart.jsx              
│   │   └── Checkout.jsx         
│   ├── styles/
│   │   ├── Navigation.styles.js  
│   │   ├── Header.js             
│   │   ├── ProductGrid.styles.js 
│   │   ├── ProductCard.styles.js 
│   │   ├── Cart.styles.js        
│   │   ├── Checkout.styles.js    
│   │   └── commonStyles.js      
│   ├── context/
│   │   └── CartContext.jsx       
│   ├── App.jsx                   
│   ├── main.jsx                  
├── index.html                   
├── vite.config.js               
└── package.json                
```

