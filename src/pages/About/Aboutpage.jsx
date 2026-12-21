import { Link } from 'react-router-dom';

const VALUES = [
  {
    title: '01 / CURATED',
    description: 'Only the essentials, selected for quality.',
  },
  {
    title: '02 / RELIABLE',
    description: 'Thoughtful products backed by support.',
  },
  {
    title: '03 / HUMAN',
    description: 'Real help whenever you need a hand.',
  },
];

function Aboutpage() {
  return (
    <main>
      <section className="page-intro" aria-labelledby="about-heading">
        <p className="eyebrow">MADE FOR WHAT’S NEXT</p>
        <h1 id="about-heading">Better tech. Better everyday.</h1>
        <p>
          VoltCart is a curated destination for gadgets that make everyday moments feel a little more
          extraordinary.
        </p>
      </section>

      <section aria-labelledby="mission-heading">
        <div className="mission-card">
          <p className="eyebrow">OUR MISSION</p>
          <h2 id="mission-heading">Make great technology feel effortless.</h2>
          <p>
            We believe the best tech fits seamlessly into your life. That’s why we focus on useful
            features, considered design, and products you’ll want to reach for every day.
          </p>
        </div>
      </section>

      <section aria-label="Our values">
        <ul>
          {VALUES.map((item) => (
            <li key={item.title}>
              <article>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </article>
            </li>
          ))}
        </ul>

        <div className="section-cta-center">
          <Link className="btn-primary" to="/products">
            Explore our products ↗
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Aboutpage;
