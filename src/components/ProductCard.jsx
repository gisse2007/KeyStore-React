import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      <p><strong>Categoría:</strong> {product.category}</p>
      <p><strong>Precio:</strong> ${product.price.toLocaleString()}</p>
      <p><strong>Valoración:</strong> {"⭐".repeat(Math.round(product.rating))}</p>
    </div>
  );
}

export default ProductCard;
