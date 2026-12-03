import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import GarmentImage from '../components/GarmentImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getProduct, products, formatPrice, discountPct } from '../data/products.js';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  if (!product) {
    return (
      <div className="section empty">
        <p>We couldn't find that product.</p>
        <Link to="/shop" className="btn">Back to shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const add = (goToBag) => {
    if (!size) { setError('Choose a size first.'); return; }
    setError('');
    addToCart(product.id, size, qty);
    if (goToBag) navigate('/cart');
  };

  return (
    <div className="section">
      <p className="crumbs">
        <Link to="/shop">Shop</Link> / <Link to={`/shop/${product.category}`}>{product.category}</Link> / {product.name}
      </p>
      <div className="detail">
        <div className="detail-img">
          <GarmentImage type={product.type} colors={product.colors} pattern={product.pattern} label={product.name} />
        </div>
        <div className="detail-info">
          <p className="brand">{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="price big">
            <strong>{formatPrice(product.price)}</strong> <s>{formatPrice(product.mrp)}</s>
            <span className="off">{discountPct(product)}% off</span>
          </p>
          <p>{product.desc}</p>

          <div className="field">
            <label>Size</label>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button key={s} type="button" className={`size ${size === s ? 'on' : ''}`} onClick={() => { setSize(s); setError(''); }}>
                  {s}
                </button>
              ))}
            </div>
            {error && <p className="error">{error}</p>}
          </div>

          <div className="field">
            <label>Quantity</label>
            <div className="qty">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div className="detail-actions">
            <button className="btn" onClick={() => add(false)}>Add to bag</button>
            <button className="btn btn-ghost" onClick={() => add(true)}>Buy now</button>
          </div>
        </div>
      </div>

      <h2 className="section-title">You may also like</h2>
      <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}
