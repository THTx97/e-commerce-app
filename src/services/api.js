const BASE_URL = "https://dummyjson.com/products";

// Fetch all products
export async function fetchProducts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch products");
  return response.json(); // returns { products: [...] }
}

// Fetch a single product by ID
export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error("Failed to fetch product details");
  return response.json();
}