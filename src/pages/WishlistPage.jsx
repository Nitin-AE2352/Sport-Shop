import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/catalog';
import { useShop } from '../context/ShopContext';

export default function WishlistPage() {
  const { wishlist } = useShop();
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <section className="shop-page wishlist-page">
      <div className="shop-heading">
        <p className="section-kicker">YOUR SAVED GEAR</p>
        <h1>Wishlist</h1>
      </div>
      {savedProducts.length > 0 ? (
        <div className="product-grid shop-grid">
          {savedProducts.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={34} />
          <h2>No saved items yet</h2>
          <p>Save products so you can compare them later.</p>
          <Link to="/shop">Explore collection</Link>
        </div>
      )}
    </section>
  );
}
