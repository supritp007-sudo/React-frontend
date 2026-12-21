import { NavLink } from 'react-router-dom';

const FOOTER_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/products', label: 'Product' },
  { to: '/cart', label: 'Cart' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/faq', label: 'FAQ' },
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/login', label: 'Login' },
];

function Footer() {
  return (
    <footer>
      <section aria-label="Brand summary">
        <h2>
          VOLT<span>CART</span>
        </h2>
        <p>Good tech for what&apos;s next.</p>
      </section>

      <nav aria-label="Footer navigation">
        <ul>
          {FOOTER_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <p>© 2025 VOLTCART / BUILT FOR EVERYDAY</p>
    </footer>
  );
}

export default Footer;
