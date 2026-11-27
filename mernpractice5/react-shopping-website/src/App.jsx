import { useState } from "react";

import Navbar from "./components/Navbar";
import Category from "./components/Category";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Smart Watch",
      description: "Stylish digital watch",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 2,
      name: "Headphones",
      description: "Wireless headphones",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 3,
      name: "Shoes",
      description: "Comfortable running shoes",
      price: 2499,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 4,
      name: "Backpack",
      description: "Modern travel backpack",
      price: 999,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
  ];

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <>
      <Navbar count={cart.length} />

      <h1 className="heading">Welcome to ShopEasy</h1>

      <p className="subtitle">
        Find your favourite products at the best prices!
      </p>

      <Category />

      <h2 className="product-heading">Our Products</h2>

      <ProductList products={products} onAdd={addToCart} />

      <Footer />
    </>
  );
}

export default App;
