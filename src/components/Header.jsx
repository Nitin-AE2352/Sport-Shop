import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { cartCount, wishlist, setSearchQuery, setAssistantOpen, setCartOpen } = useShop();

  const submitSearch = (event) => {
    event.preventDefault();
    setSearchQuery(query.trim());
    navigate('/shop');
  };

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Free delivery across eligible locations in India</span>
        <span className="announcement-right">Secure payments &nbsp; | &nbsp; Easy returns</span>
      </div>
      <nav className="navbar" aria-label="Primary navigation">
        <Link className="brand" to="/" aria-label="SPORTZONE home">
          <span className="brand-mark">SZ</span>
          <span>SPORTZONE</span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'nav-links-open' : ''}`}>
          <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link to="/shop?category=Cricket" onClick={() => setMobileOpen(false)}>Cricket</Link>
          <Link to="/shop?category=Running" onClick={() => setMobileOpen(false)}>Running</Link>
          <Link to="/shop?category=Football" onClick={() => setMobileOpen(false)}>Football</Link>
        </div>

        <form className="search-form" onSubmit={submitSearch} role="search">
          <Search size={17} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search gear"
            aria-label="Search products"
          />
        </form>

        <div className="nav-actions">
          <button
            className="icon-button assistant-button"
            type="button"
            onClick={() => setAssistantOpen(true)}
            aria-label="Open AI shopping assistant"
          >
            <Sparkles size={19} />
          </button>
          <button className="icon-button" type="button" onClick={() => navigate('/wishlist')} aria-label={`${wishlist.length} saved items`}>
            <Heart size={20} />
            {wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}
          </button>
          <button className="icon-button" type="button" onClick={() => setCartOpen(true)} aria-label={`${cartCount} items in cart`}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
          </button>
          <button
            className="menu-button"
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
