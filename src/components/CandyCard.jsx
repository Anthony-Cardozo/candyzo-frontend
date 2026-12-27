import { Link } from 'react-router-dom';
import { imageFor } from '../data/products';
import './candyCard.css';

export default function CandyCard({ product }) {
  return (
    <Link to={`/candies/${product.slug}`} className="card">
      <div className="product-image">
        <img src={imageFor(product)} alt="" loading="lazy" decoding="async" />
      </div>
      <h3 className="product-name">{product.name}</h3>
      <span className="view-more">See more</span>
    </Link>
  );
}
