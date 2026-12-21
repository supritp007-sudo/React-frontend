import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductCard from '../../Components/ProductCard';
import { formatPrice, PRODUCTS } from '../../data/products';

const CATEGORIES = [
  { id: 'all', label: 'All products', countLabel: 'products' },
  { id: 'audio', label: 'Audio', countLabel: 'Audio products' },
  { id: 'wearables', label: 'Wearables', countLabel: 'Wearables' },
  { id: 'accessories', label: 'Accessories', countLabel: 'Accessories' },
];

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.id));

function Productpage() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialCategory = useMemo(() => {
    const hashValue = location.hash.replace(/^#/, '').toLowerCase();
    return VALID_CATEGORIES.has(hashValue) ? hashValue : 'all';
  }, [location.hash]);

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      navigate(location.pathname, { replace: true });
    } else {
      navigate(`${location.pathname}#${categoryId}`, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const trimmed = searchQuery.trim();
    const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const searchRegex = escaped ? new RegExp(escaped, 'i') : null;

    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const searchableText = `${product.name} ${product.specs} ${formatPrice(product.price)} ${product.price}`;
      const matchesSearch = !searchRegex || searchRegex.test(searchableText);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  return (
    <main>
      <section className="page-intro" aria-labelledby="products-heading">
        <p className="eyebrow">SHOP THE COLLECTION</p>
        <h1 id="products-heading">Your next upgrade.</h1>
        <p>Discover thoughtfully selected gadgets for work, play, and everything in between.</p>
      </section>

      <section aria-label="Product catalog">
        <div className="catalog-toolbar">
          <div role="group" aria-label="Filter products by category">
            <ul>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    aria-pressed={activeCategory === category.id}
                    onClick={() => handleCategoryChange(category.id)}
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="catalog-meta">
            <input
              id="product-search"
              className="catalog-search"
              type="search"
              placeholder="Search gadgets..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <p id="catalog-count" className="catalog-count">
              Showing {filteredProducts.length} {activeCategoryMeta.countLabel}
            </p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <ul className="product-grid">
            {filteredProducts.map((product) => (
              <li key={product.id} data-category={product.category}>
                <ProductCard product={product} headingTag="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <p id="catalog-empty" className="catalog-empty">
            No matching products found. Try a different keyword or category.
          </p>
        )}
      </section>
    </main>
  );
}

export default Productpage;
