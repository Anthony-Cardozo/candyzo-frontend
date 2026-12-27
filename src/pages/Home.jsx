import { Link } from 'react-router-dom';
import CandyCard from '../components/CandyCard';
import products from '../data/products';
import './home.css';

export default function Home() {
  return (
    <div className="body">
      <div className="hero-section">
        <div className="hero-text">
          <p>Your Favorite Candy, Drenched in Chamoy & Love.</p>
          <Link to="/candies" className="btn">See the Candy</Link>
        </div>
      </div>

      <div className="best-sellers">
        <h2>Favorites</h2>
        <div className="product-list">
          {products.slice(0, 4).map((product) => (
            <CandyCard key={product.slug} product={product} />
          ))}
        </div>
        <Link to="/candies" className="btn">View All</Link>
      </div>

      <div className="hero-section2">
        <div className="learn-more">
          <p>What's backstage?</p>
          <Link to="/about" className="learn-more-btn">Learn More</Link>
        </div>
      </div>
    </div>
  );
}
