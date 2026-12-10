import { Heart, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function ProductModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    setCartOpen,
    wishlist,
    toggleWishlist,
  } = useShop();

  if (!selectedProduct) return null;
  const saved = wishlist.includes(selectedProduct.id);

  const addAndView = () => {
    addToCart(selectedProduct);
    setSelectedProduct(null);
    setCartOpen(true);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedProduct(null)}>
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-label={selectedProduct.name}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Close product view">
          <X size={20} />
        </button>
        <div className="modal-image">
          <img src={selectedProduct.image} alt={selectedProduct.name} />
        </div>
        <div className="modal-details">
          <p className="product-brand">{selectedProduct.brand} / {selectedProduct.category}</p>
          <h2>{selectedProduct.name}</h2>
          <div className="rating">
            <Star size={15} fill="currentColor" />
            <strong>{selectedProduct.rating}</strong>
            <span>{selectedProduct.reviews} verified ratings</span>
          </div>
          <div className="modal-price">
            <strong>{formatINR(selectedProduct.price)}</strong>
            {selectedProduct.oldPrice && <del>{formatINR(selectedProduct.oldPrice)}</del>}
          </div>
          <p className="modal-description">
            Performance-ready equipment selected for comfort, durability and consistent play. Stock and delivery depend on your PIN code.
          </p>
          <div className="modal-benefits">
            <span><ShieldCheck size={17} /> Secure shopping</span>
            <span><ShoppingBag size={17} /> Easy returns</span>
          </div>
          <div className="modal-actions">
            <button className="modal-add" type="button" onClick={addAndView}>Add to bag</button>
            <button
              className={`modal-wishlist ${saved ? 'is-active' : ''}`}
              type="button"
              onClick={() => toggleWishlist(selectedProduct.id)}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart size={19} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
