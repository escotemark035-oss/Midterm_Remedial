import React from "react";
import "./FeaturedProduct.css";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  image: string;
}

interface FeaturedProductProps {
  product: Product;
  quantity: number;
  updateQuantity: (id: number, change: number, stock: number, price: number) => void;
}

const FeaturedProduct: React.FC<FeaturedProductProps> = ({
  product,
  quantity,
  updateQuantity,
}) => {
  return (
    <div className="featured-product">
      <img src={product.image} alt={product.name} />
      <div className="info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p><strong>₱{product.price.toLocaleString()}</strong></p>
        <p>Stock: {product.stock}</p>
        <p>⭐ {product.rating}</p>
        <div className="quantity-controls">
          <button
            onClick={() => updateQuantity(product.id, -1, product.stock, product.price)}
            disabled={quantity <= 0}
          >
            −
          </button>
          <span>{quantity}</span>
          <button
            onClick={() => updateQuantity(product.id, 1, product.stock, product.price)}
            disabled={quantity >= product.stock}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProduct;
