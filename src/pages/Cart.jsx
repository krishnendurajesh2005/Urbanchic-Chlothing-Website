import { Link, useNavigate } from 'react-router-dom';
import GarmentImage from '../components/GarmentImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Cart() {
  const { lines, subtotal, updateQty, removeItem } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 49;

  if (lines.length === 0) {
    return (
      <div className="section empty">
        <h1 className="page-title">Your bag is empty</h1>
        <p>Pick something you like and it will show up here.</p>
        <Link to="/shop" className="btn">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <h1 className="page-title">Your bag</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {lines.map(({ product, size, qty }) => (
            <li key={product.id + size} className="cart-row">
              <Link to={`/product/${product.id}`} className="cart-thumb">
                <GarmentImage type={product.type} colors={product.colors} pattern={product.pattern} label={product.name} />
              </Link>
              <div className="cart-info">
                <p className="brand">{product.brand}</p>
                <h3>{product.name}</h3>
                <p>Size {size}</p>
                <div className="qty">
                  <button onClick={() => updateQty(product.id, size, qty - 1)} aria-label="Decrease quantity">−</button>
                  <span>{qty}</span>
                  <button onClick={() => updateQty(product.id, size, qty + 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="cart-price">
                <strong>{formatPrice(product.price * qty)}</strong>
                <button className="link-btn" onClick={() => removeItem(product.id, size)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="sum-row"><span>Delivery</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
          <div className="sum-row total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          {subtotal < 999 && <p className="hint">Add {formatPrice(999 - subtotal)} more for free delivery.</p>}
          <button className="btn btn-block" onClick={() => navigate('/checkout')}>Go to checkout</button>
          <Link to="/shop" className="text-link center">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
