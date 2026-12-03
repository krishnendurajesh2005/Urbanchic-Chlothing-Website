import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="logo logo-light">Urban<span>Chic</span></div>
          <p>Clothes for the whole family, picked with colour in mind.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop/men">Men</Link>
          <Link to="/shop/women">Women</Link>
          <Link to="/shop/children">Children</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/contact">Contact us</Link>
          <Link to="/orders">My orders</Link>
          <Link to="/skin-analysis">Colour match</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Log in</Link>
          <Link to="/register">Create account</Link>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} UrbanChic. All rights reserved.</p>
    </footer>
  );
}
