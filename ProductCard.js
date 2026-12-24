import React from "react";
import "./ProductCard.css";

export default function ProductCard({ product, addToCart, isWishlisted = false, onToggleWishlist = () => {}, isCompared = false, onToggleCompare = () => {}, onViewDetails = () => {} }) {
  const stockLabel = product.stock === 0 ? "Out of stock" : product.stock <= 3 ? `Only ${product.stock} left` : "In stock";
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" decoding="async" />
        <span className="product-category">{product.category}</span>
        <span className={`stock-badge ${product.stock === 0 ? "out-of-stock" : product.stock <= 3 ? "low-stock" : ""}`}>{stockLabel}</span>
        <button className={`wishlist-button ${isWishlisted ? "is-saved" : ""}`} type="button" aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`} aria-pressed={isWishlisted} onClick={() => onToggleWishlist(product.id)}>{isWishlisted ? "♥" : "♡"}</button>
      </div>
      <div className="product-info">
        <h3><button className="product-title-button" type="button" onClick={() => onViewDetails(product)}>{product.title}</button></h3>
        <p className="product-description">{product.description}</p>
        <button className="compare-button" type="button" aria-pressed={isCompared} onClick={() => onToggleCompare(product.id)}>{isCompared ? "Selected to compare" : "Compare"}</button>
        <div className="product-card-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><button type="button" disabled={product.stock === 0} onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`}>Add to bag <span aria-hidden="true">+</span></button></div>
      </div>
    </article>
  );
}