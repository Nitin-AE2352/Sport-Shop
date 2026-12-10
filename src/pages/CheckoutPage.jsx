import { Check, MapPin, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function CheckoutPage() {
  const { cart, clearCart } = useShop();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const createLocalOrder = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get('name') || !form.get('phone') || !form.get('pin') || !form.get('address')) return;
    const nextOrderNumber = `SZ${Date.now().toString().slice(-8)}`;
    const order = {
      reference: nextOrderNumber,
      createdAt: new Date().toISOString(),
      customer: {
        name: form.get('name'),
        phone: form.get('phone'),
        email: form.get('email'),
        address: form.get('address'),
        pin: form.get('pin'),
        city: form.get('city'),
      },
      items: cart,
      total,
    };
    try {
      localStorage.setItem('sportzone-last-order', JSON.stringify(order));
    } catch {
      // Checkout can still continue if browser storage is unavailable.
    }
    setOrderNumber(nextOrderNumber);
    setConfirmed(true);
    clearCart();
  };

  if (confirmed) {
    return (
      <section className="order-confirmation">
        <div className="confirmation-icon"><Check size={32} /></div>
        <p className="section-kicker">DEMO ORDER CREATED</p>
        <h1>Order details saved</h1>
        <p>Your demo order reference is <strong>{orderNumber}</strong>. No payment was collected.</p>
        <Link className="primary-button" to="/shop">Continue shopping</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="order-confirmation">
        <ShoppingBag size={38} />
        <h1>Your bag is empty</h1>
        <p>Add products before starting checkout.</p>
        <button className="primary-button" type="button" onClick={() => navigate('/shop')}>Shop collection</button>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <p className="section-kicker">SECURE CHECKOUT</p>
        <h1>Delivery details</h1>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={createLocalOrder}>
          <div className="checkout-note">
            <MapPin size={18} />
            <span><strong>Demo checkout</strong><small>No payment is collected in this Phase 1 build.</small></span>
          </div>
          <div className="form-grid">
            <label>Full name<input name="name" required autoComplete="name" placeholder="Aarav Sharma" /></label>
            <label>Phone number<input name="phone" required pattern="[6-9][0-9]{9}" autoComplete="tel" placeholder="9876543210" /></label>
            <label className="full-field">Email address<input name="email" type="email" required autoComplete="email" placeholder="aarav@example.com" /></label>
            <label className="full-field">Address<textarea name="address" required rows="3" autoComplete="street-address" placeholder="House, street and landmark" /></label>
            <label>PIN code<input name="pin" required pattern="[1-9][0-9]{5}" inputMode="numeric" placeholder="110001" /></label>
            <label>City<input name="city" required placeholder="New Delhi" /></label>
          </div>
          <button className="checkout-submit" type="submit">Create demo order · {formatINR(total)}</button>
        </form>
        <aside className="checkout-summary">
          <h2>Order summary</h2>
          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt="" />
              <div><p>{item.name}</p><span>Qty {item.quantity}</span></div>
              <strong>{formatINR(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="checkout-total"><span>Total</span><strong>{formatINR(total)}</strong></div>
        </aside>
      </div>
    </section>
  );
}
