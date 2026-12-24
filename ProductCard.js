import React from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <button className="compare-button" type="button" aria-pressed={isCompared} onClick={() => onToggleCompare(product.id)}>{isCompared ? "Selected to compare" : "Compare"}</button>
        <div className="product-card-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><button type="button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`}>Add to bag <span aria-hidden="true">+</span></button></div>
      </div>
    </article>
  );
}

export default ProductCard;