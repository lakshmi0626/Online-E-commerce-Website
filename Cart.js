import React, { useState } from "react";
import "./Cart.css";

function Cart({ cart, setOrderPlaced }) {
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("Standard");

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const placeOrder = () => {
    if (!address) {
      alert("Enter address");
      return;
    }
    setOrderPlaced(true);
  };

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>

      {cart.length === 0 && <p>No items</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <span>Qty: {item.qty}</span>
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3>Total: ₹{total}</h3>

          <textarea
            placeholder="Enter Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <select
            value={delivery}
            onChange={(e) => setDelivery(e.target.value)}
          >
            <option>Standard Delivery</option>
            <option>Express Delivery</option>
          </select>

          <button onClick={placeOrder}>Place Order 🚀</button>
        </>
      )}
    </div>
  );
}

export default Cart;