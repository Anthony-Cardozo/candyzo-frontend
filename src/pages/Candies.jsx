import CandyCard from '../components/CandyCard';
import products from '../data/products';
import './candies.css';

export default function Candies() {
  return (
    <div className="body">
      <h1>Gummy Enchilados</h1>
      <div className="product-list">
        {products.map((product) => (
          <CandyCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
