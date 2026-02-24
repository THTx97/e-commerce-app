import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Spinner, Alert, Button, Carousel } from "react-bootstrap";
import { fetchProductById } from "../services/api";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!product) return null;

  return (
    <div className="mt-4">
      <h2 className="mb-3">{product.title}</h2>

      <Carousel className="mb-4">
        {product.images.map((img, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100"
              src={img}
              alt={`Slide ${index}`}
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>
        ))}
      </Carousel>

      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>

      <Button variant="secondary" onClick={() => navigate(-1)}>
        ⬅ Back to Products
      </Button>
    </div>
  );
}

export default ProductDetail;