import { Link } from 'react-router-dom';

const PRIVACY_SECTIONS = [
  {
    id: 'privacy-01',
    title: '01 Information we collect',
    body: 'We collect the information you provide when you place an order, contact us, or create an account, including contact and shipping details.',
  },
  {
    id: 'privacy-02',
    title: '02 How we use information',
    body: 'We use your information to process orders, provide support, improve our services, and communicate about your purchase.',
  },
  {
    id: 'privacy-03',
    title: '03 Sharing and security',
    body: 'We share information only with service providers needed to fulfill orders and operate our store. We take reasonable steps to protect your data.',
  },
  {
    id: 'privacy-04',
    title: '04 Your choices',
    body: 'You may request access, correction, or deletion of your personal information by contacting our support team.',
  },
];

function Privacypage() {
  return (
    <main>
      <article aria-labelledby="privacy-heading">
        <header>
          <p className="eyebrow">THE DETAILS</p>
          <h1 id="privacy-heading">Privacy policy.</h1>
          <p>How we collect, use, and protect your information.</p>
          <p className="legal-updated">
            LAST UPDATED / <time dateTime="2025-01">JANUARY 2025</time>
          </p>
        </header>

        {PRIVACY_SECTIONS.map((section) => (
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

export default Privacypage;
