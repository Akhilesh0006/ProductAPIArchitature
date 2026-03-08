import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductCard.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://localhost:7268/api/products");
        setProducts(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Unable to load products. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getStockStatus = (stock) => {
    if (stock === 0) return "out-of-stock";
    if (stock < 5) return "low-stock";
    return "";
  };

  const getStockText = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock < 5) return `Only ${stock} left`;
    return `${stock} in stock`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>⚠️ Oops!</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>📭 No Products</h2>
          <p>No products available at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-container">
      <div className="header">
        <h1>✨ Our Collection</h1>
        <p>Explore our premium products</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                />
              ) : (
                <div className="product-placeholder">📦</div>
              )}
            </div>

            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>

              <div className="product-footer">
                <span className="product-price">₹{product.price.toFixed(2)}</span>
                <span className={`product-stock ${getStockStatus(product.stock)}`}>
                  {getStockText(product.stock)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;