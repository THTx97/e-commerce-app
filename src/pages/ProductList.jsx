import { useState, useEffect } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../services/api";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <Row>
      {products.map((product) => (
        <Col key={product.id} md={3} className="mb-4">
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductList;