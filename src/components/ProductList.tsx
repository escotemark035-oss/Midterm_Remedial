import React from "react";
import "./ProductList.css";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  image: string;
}

interface ProductListProps {
  products: Product[];
  quantities: { [key: number]: number };
  updateQuantity: (id: number, change: number, stock: number, price: number) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  quantities,
  updateQuantity,
}) => {
  return (
    <div className="product-list">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <img src={p.image} alt={p.name} />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p><strong>₱{p.price.toLocaleString()}</strong></p>
          <p>Stock: {p.stock}</p>
          <p>⭐ {p.rating}</p>
          <div className="quantity-controls">
            <button
              onClick={() => updateQuantity(p.id, -1, p.stock, p.price)}
              disabled={(quantities[p.id] || 0) === 0}
            >
              −
            </button>
            <span>{quantities[p.id] || 0}</span>
            <button
              onClick={() => updateQuantity(p.id, 1, p.stock, p.price)}
              disabled={(quantities[p.id] || 0) >= p.stock}
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
