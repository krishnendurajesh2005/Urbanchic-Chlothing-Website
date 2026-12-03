import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../data/products.js';

const COUPONS = { ROSE10: 0.1 };

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '', phone: '', address: '', city: '', pin: '',
    method: 'card', cardNumber: '', expiry: '', cvv: '', upi: '',
  });
  const [errors, setErrors] = useState({});
  const [coupon, setCoupon] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [paying, setPaying] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (lines.length === 0) {
    return (
      <div className="section empty">
        <h1 className="page-title">Nothing to check out</h1>
        <p>Your bag is empty.</p>
        <Link to="/shop" className="btn">Browse clothing</Link>
      </div>
    );
  }

  const discount = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount >= 999 ? 0 : 49;
  const total = afterDiscount + shipping;

  const applyCoupon = () => {
    const rate = COUPONS[coupon.trim().toUpperCase()];
    if (rate) { setDiscountRate(rate); setCouponMsg('Coupon applied: 10% off.'); }
    else { setDiscountRate(0); setCouponMsg('That code is not valid.'); }
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a 10-digit mobile number.';
    if (form.address.trim().length < 6) e.address = 'Enter your full address.';
    if (form.city.trim().length < 2) e.city = 'Enter your city.';
    if (!/^\d{6}$/.test(form.pin)) e.pin = 'Enter a 6-digit PIN code.';
    if (form.method === 'card') {
      if (form.cardNumber.replace(/\s/g, '').length !== 16 || !/^\d+$/.test(form.cardNumber.replace(/\s/g, ''))) e.cardNumber = 'Enter a 16-digit card number.';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) e.expiry = 'Use MM/YY.';
      if (!/^\d{3}$/.test(form.cvv)) e.cvv = '3 digits.';
    }
    if (form.method === 'upi' && !/^[\w.-]{2,}@[\w]{2,}$/.test(form.upi)) e.upi = 'Enter a valid UPI ID, like name@bank.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const pay = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPaying(true);
    // Simulated payment. Replace this with Razorpay/Stripe in a real shop.
    setTimeout(() => {
      const order = {
        id: 'UC' + Date.now().toString().slice(-8),
        email: user.email,
        date: new Date().toISOString(),
        items: lines.map((l) => ({ id: l.product.id, name: l.product.name, size: l.size, qty: l.qty, price: l.product.price })),
        total, method: form.method,
        address: `${form.name}, ${form.address}, ${form.city} - ${form.pin}`,
      };
      const all = JSON.parse(localStorage.getItem('uc_orders') || '[]');
      localStorage.setItem('uc_orders', JSON.stringify([order, ...all]));
      clearCart();
      navigate(`/order-success/${order.id}`, { replace: true });
    }, 1600);
  };

  const field = (k, label, props = {}) => (
    <div className={`field ${errors[k] ? 'bad' : ''}`}>
      <label htmlFor={k}>{label}</label>
      <input id={k} value={form[k]} onChange={set(k)} {...props} />
      {errors[k] && <p className="error">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="section">
      <h1 className="page-title">Checkout</h1>
      <form className="checkout-layout" onSubmit={pay} noValidate>
        <div className="panel">
          <h2>Delivery address</h2>
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('phone', 'Mobile number', { inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}
          {field('address', 'Address', { autoComplete: 'street-address' })}
          <div className="two">
            {field('city', 'City')}
            {field('pin', 'PIN code', { inputMode: 'numeric', maxLength: 6 })}
          </div>

          <h2>Payment</h2>
          <div className="methods">
            {[['card', 'Card'], ['upi', 'UPI'], ['cod', 'Cash on delivery']].map(([v, l]) => (
              <label key={v} className={`method ${form.method === v ? 'on' : ''}`}>
                <input type="radio" name="method" value={v} checked={form.method === v} onChange={set('method')} />
                {l}
              </label>
            ))}
          </div>

          {form.method === 'card' && (
            <>
              {field('cardNumber', 'Card number', { inputMode: 'numeric', placeholder: '1234 5678 9012 3456', maxLength: 19 })}
              <div className="two">
                {field('expiry', 'Expiry', { placeholder: 'MM/YY', maxLength: 5 })}
                {field('cvv', 'CVV', { type: 'password', inputMode: 'numeric', maxLength: 3 })}
              </div>
              <p className="hint">This is a demo store. No real payment is taken, so any 16 digits will work.</p>
            </>
          )}
          {form.method === 'upi' && field('upi', 'UPI ID', { placeholder: 'name@bank' })}
          {form.method === 'cod' && <p className="hint">Pay with cash or UPI when your order arrives.</p>}
        </div>

        <aside className="summary">
          <h2>Order summary</h2>
          <ul className="mini">
            {lines.map((l) => (
              <li key={l.product.id + l.size}>
                <span>{l.product.name} ({l.size}) × {l.qty}</span>
                <span>{formatPrice(l.product.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="coupon">
            <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
            <button type="button" className="btn btn-ghost btn-small" onClick={applyCoupon}>Apply</button>
          </div>
          {couponMsg && <p className="hint">{couponMsg}</p>}
          <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          {discount > 0 && <div className="sum-row"><span>Discount</span><span>−{formatPrice(discount)}</span></div>}
          <div className="sum-row"><span>Delivery</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
          <div className="sum-row total"><span>Total</span><span>{formatPrice(total)}</span></div>
          <button className="btn btn-block" disabled={paying}>
            {paying ? 'Processing payment…' : form.method === 'cod' ? 'Place order' : `Pay ${formatPrice(total)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}
