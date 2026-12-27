import { Link, useParams } from 'react-router-dom';
import { findBySlug, imageFor } from '../data/products';
import NotFound from './NotFound';
import './candy.css';

export default function Candy() {
  const product = findBySlug(useParams().slug);
  if (!product) return <NotFound />;

  return (
    <div className="product-page">
      <h1>{product.name}</h1>
      <div className="product-image">
        <img src={imageFor(product)} alt={`${product.name} coated in chamoy and chili`} />
      </div>
      <p>{product.description}</p>
      <Link to="/contact" className="ask-link">
        Ask us about this candy
      </Link>
    </div>
  );
}
