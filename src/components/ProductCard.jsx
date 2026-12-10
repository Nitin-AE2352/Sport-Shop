import { Heart, Plus, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct } = useShop();
  const saved = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`wishlist-button ${saved ? 'is-active' : ''}`}
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button
          className="product-image-button"
          type="button"
          onClick={() => setSelectedProduct(product)}
          aria-label={`View ${product.name}`}
        >
          <img src={product.image} alt={product.name} loading="lazy" />
        </button>
      </div>
      <div className="product-info">
        <p className="product-brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <div className="rating">
          <Star size={14} fill="currentColor" />
          <strong>{product.rating}</strong>
          <span>({product.reviews})</span>
        </div>
        <div className="product-bottom">
          <div className="price">
            <strong>{formatINR(product.price)}</strong>
            {product.oldPrice && <del>{formatINR(product.oldPrice)}</del>}
          </div>
          <button
            className="add-button"
            type="button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
