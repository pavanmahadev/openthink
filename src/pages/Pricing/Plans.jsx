import React from 'react';

const plans = [
  {
    name: 'Basic',
    index: '01',
    price: '₹499',
    audience: 'Best for first submissions',
    blurb: 'A clean starting point for first-time authors who want to publish without overcomplicating the process.',
    features: [
      'Single paper submission lane',
      'Core editorial screening',
      'Basic peer review support',
      'Digital publication certificate',
      'Research library listing',
      'Email assistance',
    ],
    tone: 'basic',
    kicker: 'Simple and quick',
    accent: 'Launch clean',
  },
  {
    name: 'Standard',
    index: '02',
    price: '₹999',
    audience: 'Best for growing visibility',
    blurb: 'A sharper option for authors who want more visibility, stronger support, and faster editorial movement.',
    features: [
      'Priority review routing',
      'Enhanced publication certificate',
      'DOI assignment',
      'Profile and library visibility boost',
      'Citation tracking',
      'Priority support inbox',
    ],
    tone: 'standard',
    badge: 'Best Value',
    kicker: 'Balanced and popular',
    accent: 'Move faster',
  },
  {
    name: 'Premium',
    index: '03',
    price: '₹1999',
    audience: 'Best for high-touch support',
    blurb: 'For ambitious submissions that need more attention, deeper support, and a more polished publishing path.',
    features: [
      'Journal-focused editorial handling',
      'Advanced review coordination',
      'Premium publication certificate',
      'DOI assignment',
      'Indexing support guidance',
      'Citation tracking',
      'Featured author placement',
      'Dedicated support channel',
      'Revision assistance',
    ],
    tone: 'premium',
    kicker: 'Full support mode',
    accent: 'Polish everything',
  },
];

const Plans = () => {
  return (
    <section className="pricing-plans" id="pricing-plans">
      <div className="pricing-plans__header">
        <span className="pricing-plans__label">Plans</span>
        <h2>Three catchy plans. One cleaner publishing journey.</h2>
        <p>
          Fresh naming, sharper copy, and clearer differences. Pick the lane that matches how much support,
          speed, and visibility you want around your submission.
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`pricing-card pricing-card--${plan.tone}`}
          >
            <div className="pricing-card__stripe" />

            <div className="pricing-card__topline">
              <div className="pricing-card__meta">
                <span className="pricing-card__index">{plan.index}</span>
                <span className="pricing-card__kicker">{plan.kicker}</span>
              </div>
              {plan.badge ? <span className="pricing-card__badge">{plan.badge}</span> : null}
            </div>

            <div className="pricing-card__header">
              <span className="pricing-card__accent">{plan.accent}</span>
              <h3>{plan.name}</h3>
              <p className="pricing-card__audience">{plan.audience}</p>
              <div className="pricing-card__price-row">
                <strong>{plan.price}</strong>
                <span>per paper</span>
              </div>
              <p>{plan.blurb}</p>
            </div>

            <ul className="pricing-card__list">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Plans;
