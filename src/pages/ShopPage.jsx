import { Filter, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AIAssistant from '../components/AIAssistant';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/catalog';
import { useShop } from '../context/ShopContext';

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('popular');
  const { searchQuery, setSearchQuery } = useShop();

  useEffect(() => {
    const nextCategory = searchParams.get('category');
    setCategory(nextCategory && categories.some((item) => item.name === nextCategory) ? nextCategory : 'All');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = products.filter((product) =>
      (category === 'All' || product.category === category) &&
      (!searchQuery ||
        `${product.name} ${product.brand} ${product.category}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())),
    );
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [category, searchQuery, sort]);

  return (
    <section className="shop-page">
      <div className="shop-heading">
        <p className="section-kicker">SPORTZONE COLLECTION</p>
        <h1>{searchQuery ? `Results for “${searchQuery}”` : 'Shop sports gear'}</h1>
      </div>
      <div className="shop-toolbar">
        <div className="category-filters">
          {['All', ...categories.map((item) => item.name)].map((item) => (
            <button
              type="button"
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="sort-control">
          <SlidersHorizontal size={16} />
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
            <option value="popular">Popular</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      {searchQuery && (
        <button className="clear-search" type="button" onClick={() => setSearchQuery('')}>
          Clear search
        </button>
      )}
      {filtered.length > 0 ? (
        <div className="product-grid shop-grid">
          {filtered.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      ) : (
        <div className="empty-state">
          <Filter size={28} />
          <h2>No equipment found</h2>
          <p>Try another sport or clear the search to browse the full collection.</p>
          <button type="button" onClick={() => { setCategory('All'); setSearchQuery(''); }}>
            Reset filters
          </button>
        </div>
      )}
      <AIAssistant />
    </section>
  );
}
