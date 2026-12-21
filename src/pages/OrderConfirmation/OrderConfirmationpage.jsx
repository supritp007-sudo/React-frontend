import { Link } from 'react-router-dom';

function OrderConfirmationpage() {
  return (
    <main>
      <section aria-labelledby="confirmation-heading">
        <p className="eyebrow">ORDER CONFIRMED / THANK YOU</p>
        <h1 id="confirmation-heading">Good things are on their way.</h1>
        <p>Your VoltCart order is confirmed. We’ll send your tracking details as soon as it ships.</p>
        <Link className="btn-primary" to="/products">
          Continue shopping ↗
        </Link>
      </section>
    </main>
  );
}

export default OrderConfirmationpage;
