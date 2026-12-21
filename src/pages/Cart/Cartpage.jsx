import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function formatMoney(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

function Cartpage() {
  const {
    cart,
    totalCount,
    subtotal,
    shipping,
    total,
    incrementQty,
    decrementQty,
    removeItem,
  } = useCart();

  return (
    <main className="layout-split">
      <section className="page-intro" aria-labelledby="cart-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1 id="cart-heading">Your cart.</h1>
        <p>
          {totalCount === 0
            ? 'No items selected yet.'
            : `${totalCount} ${totalCount === 1 ? 'great pick' : 'great picks'}, one step closer to yours.`}
        </p>
      </section>

      <section aria-label="Cart items">
        <ul>
          {cart.length === 0 ? (
            <li>
              <div className="card-surface cart-empty">
                <h2>Your cart is empty</h2>
                <p>Explore our curated gadgets to add something great.</p>
                <Link className="btn-primary" to="/products">
                  Browse products ↗
                </Link>
              </div>
            </li>
          ) : (
            cart.map((item, index) => (
              <li key={`${item.id}-${index}`}>
                <article className="cart-item">
                  <div className="cart-item-media">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <h2>{item.name}</h2>
                  <p className="cart-item-variant">{item.specs}</p>
                  <p className="cart-item-price">{formatMoney(item.price * item.qty)}</p>
                  <div className="qty-controls" role="group" aria-label={`Quantity for ${item.name}`}>
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => decrementQty(index)}
                    >
                      −
                    </button>
                    <span aria-label="Quantity">{item.qty}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => incrementQty(index)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="btn-remove"
                    type="button"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </article>
              </li>
            ))
          )}
        </ul>
      </section>

      <aside className="card-blush" aria-labelledby="order-summary-heading">
        <h2 id="order-summary-heading">Order summary</h2>

        <dl className="summary-list">
          <dt>Subtotal</dt>
          <dd>{formatMoney(subtotal)}</dd>

          <dt>Shipping</dt>
          <dd>{shipping === 0 ? 'Free' : formatMoney(shipping)}</dd>

          <dt>Estimated tax</dt>
          <dd>Calculated at checkout</dd>

          <dt>Estimated total</dt>
          <dd>{formatMoney(total)}</dd>
        </dl>

        <div className="summary-actions">
          <Link className="btn-primary" to="/checkout">
            Proceed to checkout ↗
          </Link>
          <Link className="btn-outline" to="/products">
            Continue shopping
          </Link>
        </div>
      </aside>
    </main>
  );
}

export default Cartpage;
