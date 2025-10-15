import React from "react";
import ProductCard from "../components/ProductCard";
import './home.css';
import { Link } from 'react-router-dom';
import useProducts from "../hooks/useProducts";
/*import './loading.css';*/

export default function Home({ isModalOpen, onOpenModal }) {
  const { products, loading, error } = useProducts();

  if (loading) return <div className="loading-body"><div className="spinner"></div><p>Loading products...</p></div>;
  if (error) return <div className="error-body"><div className="spinner"></div><p>Error loading products: {error.message}</p></div>;

  return (
    <div className="body">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Small batch · Big flavor</span>
            <h1 className="hero-title">Sweet, sour, spicy — Cardozo Enchilados</h1>
            <p className="hero-subtitle">Handmade gummies drenched in signature chamoy and chili. Bold, playful, and unforgettable.</p>
            <Link to="/shop" className="hero-cta-link">
              <button className="btn-primary hero-cta">Shop Now</button>
            </Link>
          </div>
          <div className="hero-media">
            <picture>
              <source srcSet="/WatermelonHome.jpg" type="image/jpeg" />
              <img src="/WatermelonHome.jpg" alt="Assorted chamoy-coated gummies" loading="eager" />
            </picture>
          </div>
        </div>
      </section>

      <div className="best-sellers">
        <h2>Best Sellers</h2>
        <div className="product-list">
          {Array.isArray(products) && products.length > 0 ? (
            products.slice(0,4).map((prod) => (
              <ProductCard key={prod._id} product={prod} isModalOpen={isModalOpen} onOpenModal={onOpenModal}/>
            ))
          ) : (
            <p>No best sellers found.</p>
          )}
        </div>
        <Link to="/shop"><button className="btn-primary">View All</button></Link>
      </div>
      
      <div className="hero-section2">
        <div className="learn-more">
          <p>What's backstage?</p>
          <Link to="/about"><button className="btn-primary learn-more-btn">Learn More</button></Link>
        </div>
      </div>
    </div>
  );
}
