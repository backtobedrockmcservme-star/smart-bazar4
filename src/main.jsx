
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState("");

  const products = [
    { name: "Smartphone", price: 12500, emoji: "📱" },
    { name: "Laptop", price: 45000, emoji: "💻" },
    { name: "Headphone", price: 1500, emoji: "🎧" },
    { name: "Watch", price: 2200, emoji: "⌚" },
    { name: "T-Shirt", price: 650, emoji: "👕" },
    { name: "Shoes", price: 1800, emoji: "👟" },
    { name: "Furniture", price: 8500, emoji: "🛋️" },
    { name: "Home Items", price: 1200, emoji: "🏠" }
  ];

  return (
    <div>
      <header>
        <h1>SmartBazar</h1>
        <input
          placeholder="Search anything..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={() => alert("Your cart: " + cart)}>
          🛒 Cart ({cart})
        </button>
      </header>

      <section className="hero">
        <h2>Welcome to SmartBazar</h2>
        <p>Buy and Sell Everything in One Place</p>
        <button onClick={() => document.getElementById("products").scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <h2 className="heading">Explore Products</h2>

      <main id="products">
        {products.filter(p =>
          p.name.toLowerCase().includes(search.toLowerCase())
        ).map((p, i) => (
          <article key={i}>
            <div className="emoji">{p.emoji}</div>
            <h3>{p.name}</h3>
            <p>৳ {p.price.toLocaleString("en-BD")}</p>
            <button onClick={() => setCart(cart + 1)}>
              Add to Cart
            </button>
          </article>
        ))}
      </main>

      <footer>
        <h2>SmartBazar</h2>
        <p>Buy Everything. Sell Everything.</p>
        <p>© 2026 SmartBazar</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
