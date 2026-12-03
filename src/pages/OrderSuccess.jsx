import { Link, useParams } from 'react-router-dom';
import { formatPrice } from '../data/products.js';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const order = JSON.parse(localStorage.getItem('uc_orders') || '[]').find((o) => o.id === orderId);

  return (
    <div className="section narrow center-text">
      <div className="tick" aria-hidden="true">✓</div>
      <h1 className="page-title">Order placed</h1>
      <p>Thank you! Your order number is <strong>{orderId}</strong>.</p>
      {order && (
        <p>
          {formatPrice(order.total)} · {order.method === 'cod' ? 'Pay on delivery' : 'Paid'}<br />
          Delivering to {order.address}
        </p>
      )}
      <div className="hero-cta center">
        <Link to="/orders" className="btn">View my orders</Link>
        <Link to="/shop" className="btn btn-ghost">Keep shopping</Link>
      </div>
    </div>
  );
}
