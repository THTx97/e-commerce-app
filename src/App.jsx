import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Suspense, lazy } from "react";
import { Spinner } from "react-bootstrap";

const ProductList = lazy(() => import("./pages/ProductList"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Suspense
          fallback={
            <div className="text-center mt-5">
              <Spinner animation="border" variant="primary" />
              <p>Loading page...</p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;