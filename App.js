import React, { useState } from "react";
import "./App.css";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

const products = [
  // Women Wear
  {
    id: 1,
    title: "Women Dress",
    price: 1299,
    category: "Women Wear",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
  },
  {
    id: 2,
    title: "Saree",
    price: 1999,
    category: "Women Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
  },

  // Men Wear
  {
    id: 3,
    title: "Men Shirt",
    price: 999,
    category: "Men Wear",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
  },
  {
    id: 4,
    title: "Jeans",
    price: 1499,
    category: "Men Wear",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },

  // Footwear
  {
    id: 5,
    title: "Running Shoes",
    price: 1999,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1528701800489-20be3c3caa52"
  },
  {
    id: 6,
    title: "Sandals",
    price: 899,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1600180758890-6c6f2f1b3d5e"
  },

  // Electronics
  {
    id: 7,
    title: "Headphones",
    price: 2999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1518449031130-28f6d8b3f0c0"
  },
  {
    id: 8,
    title: "Mobile Phone",
    price: 14999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },

  // Beauty
  {
    id: 9,
    title: "Makeup Kit",
    price: 1499,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796"
  },

  // Home
  {
    id: 10,
    title: "Sofa",
    price: 9999,
    category: "Home",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },

  // Sports
  {
    id: 11,
    title: "Cricket Bat",
    price: 2499,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3"
  },

  // Books
  {
    id: 12,
    title: "Programming Book",
    price: 599,
    category: "Books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
  },

  // Grocery
  {
    id: 13,
    title: "Rice Bag",
    price: 899,
    category: "Grocery",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c"
  },

  // Accessories
  {
    id: 14,
    title: "Watch",
    price: 1999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552"
  }
];

const categories = [
  "All",
  "Women Wear",
  "Men Wear",
  "Footwear",
  "Electronics",
  "Beauty",
  "Home",
  "Sports",
  "Books",
  "Grocery",
  "Accessories"
];

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Add to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Filter products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <div className="container">
      <h1>🛍️ Mega Store</h1>

      {/* Cart */}
      <Cart cart={cart} setOrderPlaced={setOrderPlaced} />

      {/* Order Success */}
      {orderPlaced && (
        <h2 className="success">
          ✅ Order Placed Successfully!
        </h2>
      )}

      {/* Categories */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;