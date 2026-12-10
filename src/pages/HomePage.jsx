import { ArrowRight, ChevronRight, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import AIAssistant from '../components/AIAssistant';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/catalog';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> BUILT FOR THE INDIAN ATHLETE</p>
          <h1>YOUR GAME.<br /><em>YOUR RULES.</em></h1>
          <p className="hero-lead">
            Elite gear. Everyday performance. Curated for every sport, every skill and every ambition.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/shop">Shop collection <ArrowRight size={18} /></Link>
            <button className="text-button" type="button" onClick={() => document.querySelector('#categories')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore sports <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-rings" />
          <img
            src="/images/hero.jpg"
            alt="Athlete training with sports equipment"
          />
          <div className="hero-stat stat-one"><strong>4.8</strong><span>average rating</span></div>
          <div className="hero-stat stat-two"><strong>48h</strong><span>dispatch ready</span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Shopping benefits">
        <div><Truck size={20} /><span><strong>Fast delivery</strong><small>Serviceable locations</small></span></div>
        <div><ShieldCheck size={20} /><span><strong>Secure shopping</strong><small>Protected payments</small></span></div>
        <div><Sparkles size={20} /><span><strong>AI guided</strong><small>Find gear your way</small></span></div>
      </section>

      <section className="content-section" id="categories">
        <div className="section-heading">
          <div><p className="section-kicker">FIND YOUR SPORT</p><h2>SHOP BY CATEGORY</h2></div>
          <Link to="/shop">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" to={`/shop?category=${category.name}`} key={category.name} style={{ '--category-color': category.color, '--category-image': `url("${category.image}")` }}>
              <span className="category-icon">{category.icon}</span>
              <strong>{category.name}</strong>
              <ChevronRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section product-section">
        <div className="section-heading">
          <div><p className="section-kicker">MADE TO PERFORM</p><h2>TRENDING NOW</h2></div>
          <Link to="/shop">Shop all <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 6).map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      </section>

      <AIAssistant />
    </>
  );
}
