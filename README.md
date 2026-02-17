# ShopHub – E-commerce Website

A modern, responsive e-commerce front-end built with **React**, **Vite**, **Tailwind CSS**, and **React Router**.

## Features

- **Pages**: Home (hero, featured products, categories), Shop (product listing with filters), Product Details, Cart, Checkout, Login, Register, Wishlist
- **Components**: Navbar (logo, search, cart count, theme toggle), Footer, Product Card, Category Filter, Loading Skeleton
- **Functionality**: Add/remove cart, update quantity, cart total, search, filter by category and price, toast notifications
- **Bonus**: Dark/Light mode toggle, Wishlist, Payment method selection on checkout (UI only)

## Tech Stack

- React 19 (functional components + hooks)
- Vite 7
- React Router 7
- Tailwind CSS 4
- react-hot-toast

## Getting Started

```bash
# Install dependencies (include devDependencies)
npm install --include=dev

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) after running `npm run dev`.

## Project Structure

```
src/
├── components/     # Navbar, Footer, ProductCard, CategoryFilter, LoadingSkeleton
├── pages/          # Home, Shop, ProductDetails, Cart, Checkout, Login, Register, Wishlist
├── context/        # CartContext, ThemeContext, WishlistContext
├── data/           # products.js (mock data)
├── assets/         # (optional)
├── App.jsx
├── main.jsx
└── index.css
```

## Data

Products are defined in `src/data/products.js` with: `id`, `name`, `image`, `price`, `description`, `category`, `rating`. You can replace this with the [Fake Store API](https://fakestoreapi.com/) by fetching in Shop/ProductDetails and using the same shape.

## Deploy (get a portfolio link)

1. Push this project to **GitHub** (create a repo and push).
2. Go to **[vercel.com](https://vercel.com)** → Sign in (e.g. with GitHub).
3. Click **Add New** → **Project** → Import your GitHub repo.
4. Leave **Build Command**: `npm run build`, **Output Directory**: `dist`.
5. Click **Deploy**. In ~1 minute you’ll get a link like:
   - **https://your-project-name.vercel.app**

Use that URL in your portfolio. Updates: push to GitHub and Vercel will redeploy.

**Alternative:** [Netlify](https://netlify.com) — same idea: connect repo, build command `npm run build`, publish directory `dist`.

## Notes

- Login/Register and Checkout are **UI only** (no backend).
- Cart, wishlist, and theme are stored in React Context (in-memory; they reset on refresh).
"# shophub" 
