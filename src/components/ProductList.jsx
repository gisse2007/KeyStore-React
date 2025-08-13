import React from "react";
import products from "../products.json";
import ProductCard from "./ProductCard";
import "./Products.css"

function ProductList() {
  return (
    <section id="catalogo" className="product-list">
      <h2>Catálogo de Productos</h2>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
