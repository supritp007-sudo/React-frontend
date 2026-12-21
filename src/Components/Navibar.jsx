import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { LOGO_IMAGE } from '../data/products';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/products', label: 'All products' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/faq', label: 'FAQ' },
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy', className: 'nav-center-end' },
  { to: '/login', label: 'Login' },
];

function Navibar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount } = useCart();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const desktopMq = window.matchMedia('(min-width: 961px)');
    const handleViewportChange = (mq) => {
      if (mq.matches) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopMq.addEventListener('change', handleViewportChange);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktopMq.removeEventListener('change', handleViewportChange);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <p>FREE SHIPPING ON ORDERS OVER RS. 5,000 / BUILT FOR WHAT’S NEXT</p>

      <Link to="/" onClick={closeMenu}>
        <img src={LOGO_IMAGE} alt="VoltCart — Tech & Gadget Store" />
      </Link>

      <div className="header-mobile-controls">
        <NavLink to="/cart" className="mobile-cart-link" onClick={closeMenu}>
          Cart ({totalCount})
        </NavLink>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <nav aria-label="Primary navigation" className={menuOpen ? 'is-open' : undefined}>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to} className={item.className}>
              <NavLink to={item.to} end={item.end} onClick={closeMenu}>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/cart" onClick={closeMenu}>
              Cart ({totalCount})
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navibar;
