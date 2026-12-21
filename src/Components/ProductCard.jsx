import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

function ProductCard({ product, headingTag = 'h2', useHomeSpecs = false }) {
  const { addToCart, buyNow } = useCart();
  const Heading = headingTag;
  const specsText = useHomeSpecs ? product.homeSpecs : product.specs;

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.name} />
      </div>
      <Heading>{product.name}</Heading>
      <p className="product-specs">{specsText}</p>
      <p className="product-price">{formatPrice(product.price)}</p>
      <div className="product-actions">
        <Link
          className="text-link-accent"
          to="/cart"
          onClick={() => addToCart(product)}
        >
          Add to cart ↗
        </Link>
        <Link
          className="btn-buy"
          to="/checkout"
          onClick={() => buyNow(product)}
        >
          Buy now ↗
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
