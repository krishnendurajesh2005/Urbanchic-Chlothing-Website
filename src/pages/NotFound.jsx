import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section empty">
      <h1 className="page-title">Page not found</h1>
      <p>That page doesn't exist. Head back and keep browsing.</p>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
