import React, { useState } from "react";
import Slider from "./components/Slider";
import FeaturedProduct from "./components/FeaturedProduct";
import ProductList from "./components/ProductList";
import Summary from "./components/Summary";
import "./App.css";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  image: string;
}

// 🛒 Gadget products
const products: Product[] = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    description: "Apple’s newest flagship smartphone with the A18 Bionic chip, improved camera, and ultra-bright display.",
    price: 99990,
    stock: 8,
    rating: 5,
    image: "/images/iphone17promax.jpg",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    description: "A powerhouse Android phone with AI-assisted features and a professional-grade camera.",
    price: 84990,
    stock: 10,
    rating: 4.9,
    image: "/images/galaxys25ultra.jpg",
  },
  {
    id: 3,
    name: "MacBook Pro 14-inch",
    description: "Ultra-thin and light laptop with the Apple M3 chip for blazing-fast performance.",
    price: 89990,
    stock: 5,
    rating: 4.8,
    image: "/images/macbookairm3.jpg",
  },
  {
    id: 4,
    name: "iPad Pro M5",
    description: "A powerful tablet with an OLED display and M4 chip, perfect for work and creativity.",
    price: 75990,
    stock: 6,
    rating: 4.7,
    image: "/images/ipadprom5.jpg",
  },
];

const App: React.FC = () => {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
  const [total, setTotal] = useState(0);

  const updateQuantity = (id: number, change: number, stock: number, price: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      const newQty = Math.min(Math.max(current + change, 0), stock);
      const newQuantities = { ...prev, [id]: newQty };

      // 🧮 Recalculate total
      const newTotal = products.reduce((sum, p) => {
        return sum + (newQuantities[p.id] || 0) * p.price;
      }, 0);

      setTotal(newTotal);
      return newQuantities;
    });
  };

  const featuredProduct = products[0]; // iPhone 17 Pro Max

  return (
    <>
      <Slider />
      <div className="main-content">
        <FeaturedProduct
          product={featuredProduct}
          quantity={quantities[featuredProduct.id] || 0}
          updateQuantity={updateQuantity}
        />
        <ProductList
          products={products.slice(1)}
          quantities={quantities}
          updateQuantity={updateQuantity}
        />
      </div>
      <Summary total={total} />
    </>
  );
};

export default App;
