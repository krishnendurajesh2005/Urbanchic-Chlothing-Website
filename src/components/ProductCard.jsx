import { Link } from 'react-router-dom';
import GarmentImage from './GarmentImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, discountPct } from '../data/products.js';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card-img" aria-label={`View ${product.name}`}>
        <GarmentImage type={product.type} colors={product.colors} pattern={product.pattern} label={product.name} />
        <span className="badge">{discountPct(product)}% off</span>
      </Link>
      <div className="card-body">
        <p className="brand">{product.brand}</p>
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="price">
          <strong>{formatPrice(product.price)}</strong> <s>{formatPrice(product.mrp)}</s>
        </p>
        <button className="btn btn-block" onClick={() => addToCart(product.id, product.sizes[1])}>
          Add to bag
        </button>
      </div>
    </article>
  );
}
