import React from 'react';
import { withHeroSection } from '../../utils/routes';

const Hero = () => {
  return (
    <section className="pricing-hero" id="pricing-hero">
      <div className="pricing-hero__inner">
        <div className="pricing-hero__copy">
          <span className="pricing-hero__eyebrow">ResearchXplore Pricing</span>
          <h1>
            <span>Pick your publishing</span>
            <span>pace and move</span>
            <span>your paper forward.</span>
          </h1>
          <p>
            Fresh, readable pricing for authors who want less friction and more momentum. Start simple,
            unlock stronger review support, or go premium when your paper needs a more polished editorial path.
          </p>
          <div className="pricing-hero__actions">
            <a href={withHeroSection('#/submit-paper')} className="pricing-hero__primary">Start Submission</a>
            <a href="#pricing-plans" className="pricing-hero__secondary">See Plans</a>
          </div>
          <div className="pricing-hero__pills">
            <span>Built for faster decisions</span>
            <span>Flexible plans for every stage</span>
            <span>ResearchXplore publishing flow</span>
          </div>
        </div>

        <aside className="pricing-hero__panel">
          <div className="pricing-hero__panel-card">
            <span className="pricing-hero__panel-label">Editorial Desk</span>
            <h2 className="pricing-hero__panel-title">For work that deserves a sharper presentation.</h2>

            <div className="pricing-hero__ledger">
              <div className="pricing-hero__ledger-row">
                <span className="pricing-hero__ledger-key">Clarity</span>
                <span className="pricing-hero__ledger-value">clean submission flow</span>
              </div>
              <div className="pricing-hero__ledger-row">
                <span className="pricing-hero__ledger-key">Rhythm</span>
                <span className="pricing-hero__ledger-value">faster editorial movement</span>
              </div>
              <div className="pricing-hero__ledger-row">
                <span className="pricing-hero__ledger-key">Presence</span>
                <span className="pricing-hero__ledger-value">stronger research visibility</span>
              </div>
            </div>

            <p className="pricing-hero__panel-note">
              ResearchXplore is shaped to make a paper feel publishable before it is even published.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
