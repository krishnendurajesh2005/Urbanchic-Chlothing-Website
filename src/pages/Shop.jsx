import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { products, CATEGORIES } from '../data/products.js';

const TYPES = ['all', 'tshirt', 'top', 'hoodie', 'jacket', 'pants', 'shorts', 'skirt', 'dress', 'frock', 'kurta'];
const TYPE_LABEL = {
  all: 'All', tshirt: 'T-shirts', top: 'Tops', hoodie: 'Hoodies', jacket: 'Jackets', pants: 'Pants',
  shorts: 'Shorts', skirt: 'Skirts', dress: 'Dresses', frock: 'Frocks', kurta: 'Kurtas',
};

export default function Shop() {
  const { category } = useParams(); // men | women | children | undefined
  const [type, setType] = useState('all');
  const [sort, setSort] = useState('popular');
  const [query, setQuery] = useState('');

  const inCategory = useMemo(
    () => (category ? products.filter((p) => p.category === category) : products),
    [category]
  );
  const availableTypes = TYPES.filter((t) => t === 'all' || inCategory.some((p) => p.type === t));

  const list = useMemo(() => {
    let out = inCategory.filter(
      (p) =>
        (type === 'all' || p.type === type) &&
        (p.name + ' ' + p.brand).toLowerCase().includes(query.trim().toLowerCase())
    );
    if (sort === 'low') out = [...out].sort((a, b) => a.price - b.price);
    if (sort === 'high') out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [inCategory, type, sort, query]);

  const title = category ? CATEGORIES.find((c) => c.key === category)?.label + "'s clothing" : 'All clothing';

  return (
    <div className="section">
      <div className="tabs">
        <Link to="/shop" className={!category ? 'on' : ''}>All</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.key} to={`/shop/${c.key}`} className={category === c.key ? 'on' : ''}>{c.label}</Link>
        ))}
      </div>

      <h1 className="page-title">{title}</h1>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by name or brand"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="popular">Sort: Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <div className="chips">
        {availableTypes.map((t) => (
          <button key={t} className={`chip ${type === t ? 'on' : ''}`} onClick={() => setType(t)}>
            {TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <p>No clothes match your search. Try a different word or clear the filters.</p>
          <button className="btn" onClick={() => { setQuery(''); setType('all'); }}>Clear filters</button>
        </div>
      ) : (
        <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}
