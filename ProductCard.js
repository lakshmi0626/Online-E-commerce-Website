import React from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <div>
        <h3>{product.title}</h3>
        <p className="price">₹{product.price}</p>
        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}

export default ProductCard;