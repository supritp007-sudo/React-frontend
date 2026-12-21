import { Link } from 'react-router-dom';
import ProductCard from '../../Components/ProductCard';
import { FEATURED_PRODUCTS, HERO_IMAGE } from '../../data/products';

function Homepage() {
  return (
    <main>
      <section aria-labelledby="hero-heading">
        <p className="eyebrow">THE FUTURE, IN YOUR HANDS / 01</p>
        <h1 id="hero-heading">TECH THAT MOVES YOU.</h1>
        <p>Smart essentials. Remarkable sound. Everyday upgrades made for the way you live.</p>
        <Link className="btn-primary" to="/products">
          Explore the collection ↗
        </Link>
        <figure>
          <img
            src={HERO_IMAGE}
            alt="VoltCart wireless headphones, smartwatch, mini speaker, and earbuds"
          />
        </figure>
      </section>

      <section aria-label="Store highlights">
        <ul>
          <li>FREE SHIPPING OVER RS. 5,000</li>
          <li>1-YEAR WARRANTY</li>
          <li>CURATED FOR EVERYDAY</li>
        </ul>
      </section>

      <section aria-labelledby="featured-heading">
        <p className="eyebrow">THE GOOD STUFF</p>
        <h2 id="featured-heading">Built for your everyday.</h2>
        <p className="section-lead">A tight edit of powerful essentials, chosen to keep you moving.</p>

        <ul className="product-grid">
          {FEATURED_PRODUCTS.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} headingTag="h3" useHomeSpecs />
            </li>
          ))}
        </ul>

        <div className="section-cta-center">
          <Link className="btn-outline" to="/products">
            Shop all products ↗
          </Link>
        </div>
      </section>

      <section aria-labelledby="story-heading">
        <p className="eyebrow">LESS FUSS. MORE FUTURE.</p>
        <h2 id="story-heading">Good tech should feel simple.</h2>
        <p>
          We bring together thoughtful design, dependable performance, and the details that make a
          difference.
        </p>
        <Link className="text-link-accent" to="/about">
          Our story ↗
        </Link>
      </section>
    </main>
  );
}

export default Homepage;
