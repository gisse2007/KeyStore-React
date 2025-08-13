
import React, { useState, useEffect } from "react";
import "./Catalog.css";
import productsData from "./products.json"; 

const Catalog = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const nextSlide = () => {
    if (currentIndex < products.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="catalog-container" id="catalogo">
      <h2>Catálogo de Productos</h2>
      <div className="carousel">
        <button className="arrow left" onClick={prevSlide}>
          ❮
        </button>
        <div className="carousel-track">
          {products.slice(currentIndex, currentIndex + 3).map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="description">{product.description}</p>
              <p className="price">${product.price}</p>
              <p>Valoración: {product.rating.rate} ⭐ ({product.rating.count} reseñas)</p>
            </div>
          ))}
        </div>
        <button className="arrow right" onClick={nextSlide}>
          ❯
        </button>
      </div>
    </div>
  );
};

export default Catalog;
