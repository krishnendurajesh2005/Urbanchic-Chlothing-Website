import { Link } from 'react-router-dom';
import GarmentImage from '../components/GarmentImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

const featured = [13, 3, 27, 8, 21, 25, 4, 15].map((id) => products.find((p) => p.id === id));

const collections = [
  { key: 'men', title: 'Men', blurb: 'Tees, hoodies, chinos and kurtas', product: products[2] },
  { key: 'women', title: 'Women', blurb: 'Dresses, tops, skirts and more', product: products[12] },
  { key: 'children', title: 'Children', blurb: 'Soft, tough clothes for play', product: products[26] },
];

export default function Home() {
  const hero = [products[12], products[2], products[26]];
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Clothes for the whole family, in colours you'll love.</h1>
          <p>Shop men's, women's and children's fashion. Up to 40% off, free delivery over ₹999.</p>
          <div className="hero-cta">
            <Link to="/shop" className="btn">Shop everything</Link>
            <Link to="/skin-analysis" className="btn btn-ghost">Find your colours</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          {hero.map((p, i) => (
            <div key={p.id} className={`hero-tile t${i}`}>
              <GarmentImage type={p.type} colors={p.colors} pattern={p.pattern} />
            </div>
          ))}
        </div>
      </section>

      <section className="strip">
        <span>Free delivery over ₹999</span>
        <span>Easy 7-day returns</span>
        <span>Secure payments</span>
        <span>Use code <b>ROSE10</b> for 10% off</span>
      </section>

      <section className="section">
        <h2>Shop by who's wearing it</h2>
        <div className="collections">
          {collections.map((c) => (
            <Link key={c.key} to={`/shop/${c.key}`} className="collection">
              <GarmentImage type={c.product.type} colors={c.product.colors} pattern={c.product.pattern} />
              <div className="collection-label">
                <h3>{c.title}</h3>
                <p>{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Popular right now</h2>
          <Link to="/shop" className="text-link">See all clothing</Link>
        </div>
        <div className="grid">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="banner">
        <h2>Not sure which colours suit you?</h2>
        <p>Pick your skin tone and we'll suggest shades that work.</p>
        <Link to="/skin-analysis" className="btn btn-light">Try colour match</Link>
      </section>
    </>
  );
}
