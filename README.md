# 🛒 E-Commerce App

A React-based single-page application that displays products fetched from the [DummyJSON API](https://dummyjson.com/products).
Built using **Vite**, **React Router DOM**, and **React Bootstrap**, this project demonstrates API integration, dynamic routing, and lazy loading.

---

## 🚀 Features

- Fetches product data from DummyJSON API
- Displays product cards with image, price, and rating
- Product detail page with carousel, brand, description, and category
- Back button navigation
- Loading spinner and error handling
- Responsive design using React Bootstrap
- Lazy loading for route-based code splitting

---

## 🧠 Tech Stack

- **React.js (Vite)**
- **React Router DOM**
- **React Bootstrap + Bootstrap**
- **DummyJSON API**

---

## 📂 Folder Structure

src/
├── components/
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── pages/
│   ├── ProductList.jsx
│   └── ProductDetail.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
├── index.css
└── app.css

---

## ⚙️ Installation and Setup

1. **Clone the repository**
   git clone https://github.com/your-username/e-commerce-app.git
   cd e-commerce-app

2. **Install dependencies**
   npm install

3. **Start the development server**
   npm run dev

4. **Open the app in your browser**
   http://localhost:5173

---

## 🧩 Build for Production

To create an optimized production build:
   npm run build

To preview the build locally:
   npm run preview

---

## 📚 API Reference

**Base URL:** https://dummyjson.com/products

- **GET /products** → Fetch all products
- **GET /products/:id** → Fetch a single product by ID

---

## 🧑‍💻 Author

**Tousiff T H**
📧 youremail@example.com
🔗 https://github.com/THTx97

---

## 📄 License

This project is open source and available under the **MIT License**.
