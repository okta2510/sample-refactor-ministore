# Mini Store — React Implementation Plan

## Overview
Create a simple React mini store application with all source files placed directly inside `src/`. The project is an unrefactored, straightforward implementation — no complex abstractions, no separate directories under `src/`.

## Project Setup
- Initialize a React project (Vite + React 19)
- Install dependencies: `react`, `react-dom`
- No router, no Tailwind, no external state management — keep it minimal

## File Structure (all in `src/`)

```
src/
  App.jsx
  main.jsx
  components/
    Header.jsx
    Footer.jsx
    Button.jsx
    Card.jsx
    Cart.jsx
  store/
    Store.jsx
    cartFunction.js
    loadData.js
```

## Components

### Header (`Header.jsx`)
- Displays the store name/logo and a cart icon with item count
- Renders at the top of every page

### Footer (`Footer.jsx`)
- Displays copyright and basic links
- Renders at the bottom of every page

### Button (`Button.jsx`)
- Reusable button component with variant props (primary, secondary)
- Used across the store for actions like "Add to Cart"

### Card (`Card.jsx`)
- Displays a product with image, name, price, and "Add to Cart" button
- Used in the product listing

### Cart (`Cart.jsx`)
- Displays cart items with quantity controls and total
- Shows a summary of selected items

### Store (`Store.jsx`)
- Main store component that orchestrates the layout
- Combines Header, product listing, Cart, and Footer

### Cart Function (`cartFunction.js`)
- Pure utility module for cart operations: add, remove, update quantity, calculate total
- No React dependencies — plain JS functions

### Load Data Function (`loadData.js`)
- Exports a function that returns a static list of products
- Each product has: id, name, price, image, description

## Data Flow
1. `loadData.js` provides product data
2. `Store.jsx` renders products using `Card.jsx`
3. `cartFunction.js` manages cart state logic
4. `Cart.jsx` displays cart contents
5. `Header.jsx` shows cart item count

## Implementation Steps
1. Set up Vite React project and install dependencies
2. Create `src/components/` directory and implement Header, Footer, Button, Card, Cart
3. Create `src/store/` directory and implement Store, cartFunction, loadData
4. Wire components together in `App.jsx` and `main.jsx`
5. Verify the app runs and all components render correctly