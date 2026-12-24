import React, { useState } from "react";
import "./Cart.css";

function Cart({ cart, setOrderPlaced, updateQuantity, removeFromCart, clearCart }) {
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("Standard Delivery");
  const [coupon, setCoupon] = useState("");
  const [couponStatus, setCouponStatus] = useState("");
  const [discount, setDiscount] = useState(0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = delivery === "Express Delivery" && cart.length ? 99 : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE10" && subtotal > 0) {
      setDiscount(Math.round(subtotal * 0.1));
      setCouponStatus("10% discount applied.");
    } else {
      setDiscount(0);
      setCouponStatus("Invalid code. Try SAVE10.");
    }
  };

  const placeOrder = (event) => {
    event.preventDefault();
    if (!cart.length) return;
    if (address.trim().length < 10) {
      window.alert("Please enter a complete delivery address (at least 10 characters).");
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <section className="cart-card" aria-labelledby="cart-title">
      <div className="cart-heading"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="cart-title">Your bag <span>({cart.reduce((sum, item) => sum + item.qty, 0)})</span></h2></div><span className="cart-icon">⌑</span></div>
      {!cart.length ? <div className="cart-empty"><span>♡</span><p>Your bag is waiting.</p><small>Add something you love from the collection.</small></div> : <>
        <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-details"><strong>{item.title}</strong><span>₹{item.price.toLocaleString("en-IN")}</span><div className="quantity-control"><button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.title} quantity`}>−</button><span>{item.qty}</span><button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.title} quantity`}>+</button><button className="remove-item" type="button" onClick={() => removeFromCart(item.id)}>Remove</button></div></div><b>₹{(item.price * item.qty).toLocaleString("en-IN")}</b></div>)}</div>
        <form onSubmit={placeOrder} className="checkout-form">
          <label>Delivery address<textarea required minLength="10" placeholder="House no., street, city, PIN code" value={address} onChange={(event) => setAddress(event.target.value)} /></label>
          <label>Delivery option<select value={delivery} onChange={(event) => setDelivery(event.target.value)}><option>Standard Delivery</option><option>Express Delivery</option></select></label>
          <div className="coupon-row"><label htmlFor="coupon-code">Promo code</label><div><input id="coupon-code" value={coupon} onChange={(event) => { setCoupon(event.target.value); setCouponStatus(""); }} placeholder="Enter code" /><button type="button" onClick={applyCoupon}>Apply</button></div>{couponStatus && <small role="status">{couponStatus}</small>}</div>
          <div className="price-line"><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
          {discount > 0 && <div className="price-line discount-line"><span>Discount (SAVE10)</span><span>−₹{discount.toLocaleString("en-IN")}</span></div>}
          <div className="price-line"><span>Delivery</span><span>{deliveryFee ? `₹${deliveryFee}` : "Free"}</span></div>
          <div className="price-total"><span>Total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
          <button className="checkout-button" type="submit" disabled={!cart.length}>Place order <span>→</span></button>
          <small className="secure-note">Secure checkout · Free standard delivery</small>
        </form>
      </>}
    </section>
  );
}
export default Cart;