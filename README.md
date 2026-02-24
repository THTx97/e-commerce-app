# 🛒 E-Commerce App

A minimal React + Vite storefront demo that fetches product data from the DummyJSON API and demonstrates routing, API integration, and responsive UI.

## Table of contents

- Quick Start
- Features
- Scripts
- Project Structure
- API
- Contributing
- Author & License

## Quick Start

Prerequisites: Node 16+ and npm.

1. Install dependencies

   npm install

2. Run locally

   npm run dev

3. Open in the browser

   http://localhost:5173

4. Build for production

   npm run build

5. Preview production build

   npm run preview

6. Lint the project

   npm run lint

## Features

- Product list and detail pages
- Client-side routing with lazy-loaded routes
- Responsive UI using React Bootstrap
- Loading and error states
- Simple service layer for API calls

## Scripts (from package.json)

- `npm run dev` — start Vite dev server
- `npm run build` — build production bundle
- `npm run preview` — locally preview production build
- `npm run lint` — run ESLint

## Project structure

- `src/components/` — reusable UI components (`Navbar.jsx`, `ProductCard.jsx`)
- `src/pages/` — route views (`ProductList.jsx`, `ProductDetail.jsx`)
- `src/services/api.js` — API helper (base URL and fetch helpers)
- `src/App.jsx`, `src/main.jsx` — app entry and routing

## API

This project uses the DummyJSON product API by default. Base URL: `https://dummyjson.com/products`.

- Fetch all products: `GET /products`
- Fetch a single product: `GET /products/:id`

To switch to another API or a local mock, update the base URL in `src/services/api.js`.

## Contributing

Suggestions, bug reports, and PRs are welcome. For small changes, open an issue or submit a pull request.

## Author & License

**Tousiff T H** — tousiffth97@gmail.com

This project is released under the MIT License.
