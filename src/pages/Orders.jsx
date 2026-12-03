import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Orders() {
  const { user } = useAuth();
  const orders = JSON.parse(localStorage.getItem('uc_orders') || '[]').filter((o) => o.email === user.email);

  if (orders.length === 0) {
    return (
      <div className="section empty">
        <h1 className="page-title">No orders yet</h1>
        <p>When you place an order, you'll see it here.</p>
        <Link to="/shop" className="btn">Browse clothing</Link>
      </div>
    );
  }

  return (
    <div className="section narrow">
      <h1 className="page-title">My orders</h1>
      {orders.map((o) => (
        <div key={o.id} className="panel order">
          <div className="order-head">
            <strong>#{o.id}</strong>
            <span>{new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <strong>{formatPrice(o.total)}</strong>
          </div>
          <ul>
            {o.items.map((i, n) => (
              <li key={n}>{i.name} ({i.size}) × {i.qty}</li>
            ))}
          </ul>
          <p className="hint">Delivering to {o.address}</p>
        </div>
      ))}
    </div>
  );
}
