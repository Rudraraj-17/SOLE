import "../../styles/ProductDetail.css";
import { useState, useEffect } from "react";

const BASE_URL = "http://localhost:8000";

function ProductDetail({ product, onBack, onAddToCart }) {

  // ⭐ SAFE IMAGES ARRAY
  const images = Array.isArray(product?.images)
    ? product.images
    : [];

  // ⭐ SLIDER STATE
  const [index, setIndex] = useState(0);

  // ⭐ RESET SLIDER WHEN PRODUCT CHANGE
  useEffect(() => {
    setIndex(0);
  }, [product]);

  // ⭐ NULL GUARD (AFTER HOOKS)
  if (!product) {
    return (
      <p className="product-detail">
        No product selected
      </p>
    );
  }

  // ⭐ SLIDER FUNCTIONS
  const nextImage = () => {
    if (images.length === 0) return;
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (images.length === 0) return;
    setIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  return (
    <div className="product-detail">

      {/* BACK */}
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      {/* TITLE */}
      <h1 className="product-title">{product.name}</h1>
      <p className="product-brand">{product.brand}</p>

      {/* ⭐ IMAGE SLIDER */}
      <div className="product-image">

        {images.length > 1 && (
          <button
            className="slide-btn left"
            onClick={prevImage}
          >
            ‹
          </button>
        )}

        {images.length === 0 && (
          <p style={{ color: "red", textAlign: "center" }}>
            ⚠️ No Image Available
          </p>
        )}

        {images.length > 0 ? (
          <img
            key={index}
            src={
              images[index]?.startsWith("http")
                ? images[index]
                : `${BASE_URL}/uploads/${images[index]}`
            }
            alt={product.name}
            className="slide-img"
            onError={(e) => {
              e.target.src = `${BASE_URL}/products/placeholder.jpg`;
            }}
          />
        ) : null}

        {images.length > 1 && (
          <button
            className="slide-btn right"
            onClick={nextImage}
          >
            ›
          </button>
        )}

      </div>

      {/* ⭐ INFO */}
      <div className="product-info">

        <div>
          <p className="product-rating">
            ⭐ 4.8 Premium Sneaker Rating
          </p>

          <p className="product-desc">
            {product.description}
          </p>

          <p className="product-price">
            ₹{product.price}
          </p>

          <p className={product.stock > 0
            ? "stock-in"
            : "stock-out"}
          >
            {product.stock > 0
              ? `In Stock (${product.stock})`
              : "Out of Stock"}
          </p>

          {product.stock > 0 && (
            <div className="product-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  if (product.stock === 0) {
                    alert("Out of stock");
                    return;
                  }

                  // For now quantity = 1 (can extend later)
                  if (product.stock < 1) {
                    alert(`Only ${product.stock} available`);
                    return;
                  }

                  onAddToCart?.(product);
                  alert("Added to cart ✅");
                }}
              >
                Add to Cart
              </button>
            </div>
          )}

          {product.isLimited && (
            <p className="stock-out">
              Limited Edition Product
            </p>
          )}
        </div>

        {/* ⭐ META */}
        <div className="product-meta">

          <p><strong>Type:</strong> {product.type}</p>

          <p>
            <strong>Gender:</strong>{" "}
            {Array.isArray(product.gender) ? product.gender.join(", ") : "N/A"}
          </p>

          <p>
            <strong>Launch Date:</strong>{" "}
            {product.launchDate
              ? new Date(product.launchDate).toLocaleDateString()
              : "N/A"}
          </p>

          <p>
            <strong>Total Sales:</strong>{" "}
            {product.totalSales}
          </p>

          <p><strong>Available Colors:</strong></p>

          <ul>
            {Array.isArray(product.colors) && product.colors.length > 0 ? (
              product.colors.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))
            ) : (
              <li>No colors available</li>
            )}
          </ul>

        </div>

      </div>
    </div>
  );
}

export default ProductDetail;
