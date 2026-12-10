import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateCartQuantity, removeFromCart } = useShop();
  const navigate = useNavigate();

  if (!cartOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={() => setCartOpen(false)}>
      <aside className="cart-drawer" onMouseDown={(event) => event.stopPropagation()} aria-label="Shopping cart">
        <div className="cart-header">
          <div><ShoppingBag size={20} /><h2>Your bag</h2></div>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={21} /></button>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={34} />
            <h3>Your bag is ready</h3>
            <p>Add gear to start your next performance.</p>
            <button type="button" onClick={() => setCartOpen(false)}>Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div>
                    <p>{item.brand}</p>
                    <h3>{item.name}</h3>
                    <strong>{formatINR(item.price)}</strong>
                    <div className="quantity-control">
                      <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name} quantity`}><Plus size={14} /></button>
                    </div>
                  </div>
                  <button className="remove-item" type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><X size={16} /></button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatINR(total)}</strong></div>
              <p>Taxes and delivery are calculated at checkout.</p>
              <button type="button" onClick={() => { setCartOpen(false); navigate('/checkout'); }}>Checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
