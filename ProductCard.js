import React from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-category">{product.category}</span>
        <span className={"stock-badge" + (product.stock === 0 ? " out-of-stock" : product.stock <= 3 ? " low-stock" : "")}>{product.stock === 0 ? "Out of stock" : product.stock <= 3 ? "Only " + product.stock + " left" : "In stock"}</span>
      </div>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-card-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><button type="button" disabled={product.stock === 0} onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`}>Add to bag <span aria-hidden="true">+</span></button></div>
      </div>
    </article>
  );
}

export default ProductCard;