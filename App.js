import React, { useMemo, useState } from "react";
import "./App.css";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

const products = [
  { id: 1, title: "Women Dress", price: 1299, category: "Women Wear", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=80", description: "An easy, elegant dress for everyday plans." },
  { id: 2, title: "Saree", price: 1999, category: "Women Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80", description: "A timeless drape for celebrations." },
  { id: 3, title: "Men Shirt", price: 999, category: "Men Wear", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80", description: "A versatile shirt with a clean finish." },
  { id: 4, title: "Jeans", price: 1499, category: "Men Wear", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80", description: "A comfortable denim essential." },
  { id: 5, title: "Running Shoes", price: 1999, category: "Footwear", image: "https://images.unsplash.com/photo-1528701800489-20be3c3caa52?auto=format&fit=crop&w=700&q=80", description: "Lightweight shoes for active days." },
  { id: 6, title: "Sandals", price: 899, category: "Footwear", image: "https://images.unsplash.com/photo-1600180758890-6c6f2f1b3d5e?auto=format&fit=crop&w=700&q=80", description: "Simple comfort for warm-weather outings." },
  { id: 7, title: "Headphones", price: 2999, category: "Electronics", image: "https://images.unsplash.com/photo-1518449031130-28f6d8b3f0c0?auto=format&fit=crop&w=700&q=80", description: "Your everyday audio companion." },
  { id: 8, title: "Mobile Phone", price: 14999, category: "Electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80", description: "A smart device for work and play." },
  { id: 9, title: "Makeup Kit", price: 1499, category: "Beauty", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80", description: "A curated set of beauty essentials." },
  { id: 10, title: "Sofa", price: 9999, category: "Home", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80", description: "A cozy centrepiece for your living room." },
  { id: 11, title: "Cricket Bat", price: 2499, category: "Sports", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=700&q=80", description: "Gear up for your next game." },
  { id: 12, title: "Programming Book", price: 599, category: "Books", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80", description: "A useful addition to your learning shelf." },
  { id: 13, title: "Rice Bag", price: 899, category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80", description: "A pantry staple for your home." },
  { id: 14, title: "Watch", price: 1999, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80", description: "A minimal watch for every occasion." }
];

const categories = ["All", ...new Set(products.map((product) => product.category))];

function App() {
  const [cart, setCart] = useState(() => { try { const saved = JSON.parse(window.localStorage.getItem("mega-store-cart") || "[]"); return Array.isArray(saved) ? saved.filter((item) => item && Number.isInteger(item.id) && Number.isInteger(item.qty) && item.qty > 0) : []; } catch { return []; } });
  const [wishlist, setWishlist] = useState(() => { try { const saved = JSON.parse(window.localStorage.getItem("mega-store-wishlist") || "[]"); return Array.isArray(saved) ? saved.filter(Number.isInteger) : []; } catch { return []; } });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [priceLimit, setPriceLimit] = useState("all");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [compareIds, setCompareIds] = useState([]);

  React.useEffect(() => { window.localStorage.setItem("mega-store-cart", JSON.stringify(cart)); }, [cart]);
  React.useEffect(() => { window.localStorage.setItem("mega-store-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  const toggleWishlist = (productId) => setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.trim().toLowerCase());
      const matchesPrice = priceLimit === "all" || product.price <= Number(priceLimit);
      return matchesCategory && matchesSearch && matchesPrice;
    });
    if (sortOrder === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sortOrder === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sortOrder === "name") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [selectedCategory, searchTerm, sortOrder, priceLimit]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...product, qty: 1 }];
    });
    setOrderPlaced(false);
  };

  const updateQuantity = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item));
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));

  return (
    <main className="store-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Mega Store home"><span className="brand-mark">M</span><span>Mega Store</span></a>
        <p className="header-note">Good finds. Better everyday.</p>
        <div className="header-actions"><a className="wishlist-count" href="#products">Saved <span>{wishlist.length}</span></a><a className="header-cart" href="#cart">Bag <span>{cart.reduce((sum, item) => sum + item.qty, 0)}</span></a></div>
      </header>

      <section className="hero">
        <div><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Find a little more<br /><em>you</em> in every day.</h1><p className="hero-copy">Thoughtful picks across style, tech and home — all in one place.</p></div>
        <div className="hero-art" role="img" aria-label="Curated fashion and lifestyle collection"><span>CURATED<br />FOR YOU</span></div>
      </section>

      <section className="shop-layout">

        <div className="catalog">
          <div className="section-heading"><div><p className="eyebrow">OUR COLLECTION</p><h2>Shop the edit</h2></div><span className="result-count" aria-live="polite">{visibleProducts.length} products</span></div>
=======
        <div className="catalog" id="products">
          <div className="section-heading"><div><p className="eyebrow">OUR COLLECTION</p><h2>Shop the edit</h2></div><span className="result-count">{visibleProducts.length} products</span></div>

          <div className="toolbar">
            <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Search products" placeholder="Search products..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></label>
            <label className="sort-control"><span>Max price</span><select aria-label="Maximum price" value={priceLimit} onChange={(event) => setPriceLimit(event.target.value)}><option value="all">Any price</option><option value="1000">Up to ₹1,000</option><option value="2000">Up to ₹2,000</option><option value="5000">Up to ₹5,000</option><option value="10000">Up to ₹10,000</option></select></label>
            <label className="sort-control"><span>Sort by</span><select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label>
          </div>
          <nav className="categories" aria-label="Product categories">
            {categories.map((category) => <button key={category} type="button" className={selectedCategory === category ? "active" : ""} aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}
          </nav>

          {compareIds.length > 0 && <div className="compare-summary" role="status"><strong>{compareIds.length}/3 products selected to compare</strong><span>{products.filter((item) => compareIds.includes(item.id)).map((item) => item.title).join(" · ")}</span><button type="button" onClick={() => setCompareIds([])}>Clear comparison</button></div>}
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} />)}</div> : <div className="empty-results"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>Clear filters</button></div>}
=======

          {visibleProducts.length ? <div className="product-grid" aria-label="Product results">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} />)}</div> : <div className="empty-results"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>Clear filters</button></div>}
=======
 
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} />)}</div> : <div className="empty-results"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); setPriceLimit("all"); }}>Clear filters</button></div>}
=======
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={toggleWishlist} />)}</div> : <div className="empty-results"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>Clear filters</button></div>}



        </div>
        <aside id="cart" className="cart-panel"><Cart cart={cart} setOrderPlaced={setOrderPlaced} updateQuantity={updateQuantity} removeFromCart={removeFromCart} clearCart={() => setCart([])} /></aside>
      </section>

      {selectedProduct && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProduct(null)}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}>×</button><img src={selectedProduct.image} alt={selectedProduct.title} /><p className="eyebrow">{selectedProduct.category}</p><h2 id="detail-title">{selectedProduct.title}</h2><p>{selectedProduct.description}</p><strong>₹{selectedProduct.price.toLocaleString("en-IN")}</strong><button className="checkout-button" type="button" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>Add to bag</button></section></div>}
      {orderPlaced && <div className="order-banner" role="status">Your order has been placed successfully. Thank you for shopping with us!</div>}
=======
      {orderPlaced && <div className="order-banner" role="status" aria-live="polite">Your order has been placed successfully. Thank you for shopping with us!</div>}

      <footer className="site-footer"><span>Mega Store</span><span>Made for everyday living.</span></footer>
    </main>
  );
}

export default App;