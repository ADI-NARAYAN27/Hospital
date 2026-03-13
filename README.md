# BlueBasket Retail Ordering Frontend

Modern React frontend for browsing and ordering Pizza, Cold Drinks, and Breads.

## Tech Stack

- React + Vite
- TailwindCSS
- React Router
- Axios
- Context API
- React Icons
- Recharts
- React Hot Toast

## Folder Structure

```text
frontend
  src
    components
      Navbar.jsx
      Footer.jsx
      ProductCard.jsx
      CartItem.jsx
      Loader.jsx
    context
      AuthContext.jsx
      CartContext.jsx
    pages
      Home.jsx
      Menu.jsx
      ProductDetails.jsx
      Cart.jsx
      Checkout.jsx
      Orders.jsx
      Login.jsx
      Register.jsx
      AdminDashboard.jsx
      AdminProducts.jsx
      AdminOrders.jsx
    services
      api.js
      authService.js
      productService.js
      orderService.js
      cartService.js
    utils
      constants.js
    App.jsx
    index.css
    main.jsx
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
```

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
```

## Demo Notes

- Mock products and orders live in `src/utils/constants.js`
- Axios API placeholders are ready in `src/services/`
- JWT token and cart state persist in local storage
- Emails containing `admin` unlock the admin dashboard in demo mode
