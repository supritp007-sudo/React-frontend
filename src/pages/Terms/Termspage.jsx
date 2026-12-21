import { Link } from 'react-router-dom';

const TERMS_SECTIONS = [
  {
    id: 'terms-01',
    title: '01 Using our store',
    body: 'By accessing VoltCart, you agree to use this site lawfully and provide accurate information when placing an order.',
  },
  {
    id: 'terms-02',
    title: '02 Orders and payment',
    body: 'Prices are shown at checkout. Orders are subject to availability and confirmation; applicable taxes are calculated during checkout.',
  },
  {
    id: 'terms-03',
    title: '03 Shipping and returns',
    body: 'Delivery estimates are provided for guidance. Eligible unused items may be returned within 30 days of delivery.',
  },
  {
    id: 'terms-04',
    title: '04 Warranty and support',
    body: 'Products are covered by the stated warranty. Contact our support team if an item arrives damaged or is not working as expected.',
  },
];

function Termspage() {
  return (
    <main>
      <article aria-labelledby="terms-heading">
        <header>
          <p className="eyebrow">THE DETAILS</p>
          <h1 id="terms-heading">Terms &amp; conditions.</h1>
          <p>The terms that apply when you shop with VoltCart.</p>
          <p className="legal-updated">
            LAST UPDATED / <time dateTime="2025-01">JANUARY 2025</time>
          </p>
        </header>

        {TERMS_SECTIONS.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <p>
          <Link className="text-link-accent" to="/contact">
            Questions? Contact us ↗
          </Link>
        </p>
      </article>
    </main>
  );
}

export default Termspage;
