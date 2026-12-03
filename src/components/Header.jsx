import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={close}>
        Urban<span>Chic</span>
      </Link>

      <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>

      <nav className={`nav ${open ? 'open' : ''}`}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/shop/men" onClick={close}>Men</NavLink>
        <NavLink to="/shop/women" onClick={close}>Women</NavLink>
        <NavLink to="/shop/children" onClick={close}>Children</NavLink>
        <NavLink to="/skin-analysis" onClick={close}>Colour Match</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/orders" onClick={close} className="hello">Hi, {user.name.split(' ')[0]}</Link>
              <button className="link-btn" onClick={() => { logout(); close(); navigate('/'); }}>Log out</button>
            </>
          ) : (
            <Link to="/login" onClick={close} className="btn btn-small">Log in</Link>
          )}
          <Link to="/cart" onClick={close} className="bag" aria-label={`Bag, ${count} items`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l1 13H5L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && <span className="bag-count">{count}</span>}
          </Link>
        </div>
      </nav>
    </header>
  );
}
