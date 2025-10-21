import React, { useState } from "react";
import FeaturedProduct from "./FeaturedProduct";
import ProductList from "./ProductList";
import "./MainContent.css";

const MainContent: React.FC = () => {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
  const [total, setTotal] = useState(0);

  const products = [
    {
      id: 1,
      name: "Wireless Earbuds",
      description: "Crystal-clear sound and long battery life.",
      price: 1999,
      stock: 10,
      rating: 4.5,
      image: "/images/headphones.jpg",
    },
    {
      id: 2,
      name: "Smart Watch",
      description: "Track your health and stay connected.",
      price: 2999,
      stock: 8,
      rating: 4.7,
      image: "/images/watch.jpg",
    },
    {
      id: 3,
      name: "iPhone 15",
      description: "Powerful performance and premium design.",
      price: 59999,
      stock: 5,
      rating: 4.9,
      image: "/images/iphone.jpg",
    },
    {
      id: 4,
      name: "Gaming Laptop",
      description: "High-speed performance for gaming and work.",
      price: 69999,
      stock: 3,
      rating: 4.8,
      image: "/images/laptop.jpg",
    },
  ];

  const updateQuantity = (id: number, change: number, stock: number, price: number) => {
    setQuantities((prev) => {
      const newQty = Math.max(0, Math.min((prev[id] || 0) + change, stock));
      const newQuantities = { ...prev, [id]: newQty };

      const newTotal = products.reduce(
        (sum, p) => sum + (newQuantities[p.id] || 0) * p.price,
        0
      );
      setTotal(newTotal);
      return newQuantities;
    });
  };

  return (
    <div className="main-content">
      <FeaturedProduct
        product={products[0]}
        quantity={quantities[products[0].id] || 0}
        updateQuantity={updateQuantity}
      />
      <ProductList
        products={products.slice(1)}
        quantities={quantities}
        updateQuantity={updateQuantity}
      />
      <div className="checkout">
        <h3>Total: ₱{total.toLocaleString()}</h3>
      </div>
    </div>
  );
};

export default MainContent;
