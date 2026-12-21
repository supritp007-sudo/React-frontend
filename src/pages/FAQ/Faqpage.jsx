import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    question: 'How long does shipping take?',
    answer:
      'Orders typically arrive within 3–5 business days. You’ll receive tracking details as soon as your order ships.',
    defaultOpen: true,
  },
  {
    question: 'What does the warranty cover?',
    answer:
      'Products include a one-year warranty against manufacturing defects. Contact our support team for help.',
    defaultOpen: false,
  },
  {
    question: 'Can I return an item?',
    answer:
      'Yes. Unused items can be returned within 30 days of delivery. Contact support to start a return.',
    defaultOpen: false,
  },
];

function Faqpage() {
  return (
    <main>
      <section className="page-intro" aria-labelledby="faq-heading">
        <p className="eyebrow">NEED A HAND?</p>
        <h1 id="faq-heading">Good questions. Clear answers.</h1>
        <p>Everything you need to know about shopping with VoltCart.</p>
      </section>

      <section aria-label="Frequently asked questions">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} open={item.defaultOpen}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>

      <section aria-labelledby="faq-support-heading">
        <div className="faq-support-banner">
          <div>
            <h2 id="faq-support-heading">Still have questions?</h2>
            <p>Our support team is here to help.</p>
          </div>
          <Link className="btn-primary" to="/contact">
            Contact us ↗
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Faqpage;
