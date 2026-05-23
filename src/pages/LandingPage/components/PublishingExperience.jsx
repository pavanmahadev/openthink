import React from 'react';
import './PublishingExperience.css';

const highlights = ['Simple flow', 'Real-time updates', 'Built to move'];

const proofCards = [
    {
        title: 'Simple',
        description: 'Everything stays easy to follow.'
    },
    {
        title: 'Fast',
        description: 'Move from upload to next step faster.'
    },
    {
        title: 'Open',
        description: 'See where your paper stands instantly.'
    }
];

import { withHeroSection } from '../../../utils/routes';

const PublishingExperience = () => {
    return (
        <section id="publishing-experience" className="publishing-experience">
            <div className="publishing-hero-page">
                <div className="publishing-hero-inner">
                    <div className="publishing-hero-copy" data-reveal="left">
                        <span className="publishing-hero-eyebrow">OpenThink Publishing Experience</span>
                        <h2>Publishing that feels clear, fast, and current.</h2>
                        <p>Short steps. Live updates. Less friction.</p>

                        <div className="publishing-hero-highlights">
                            {highlights.map((highlight) => (
                                <span key={highlight}>{highlight}</span>
                            ))}
                        </div>

                        <div className="publishing-hero-actions">
                            <a href={withHeroSection('#/how-works')} className="btn-primary btn-large hero-link-button">
                                Explore the Flow
                            </a>
                        </div>
                    </div>

                    <div className="publishing-hero-visual" aria-hidden="true" data-reveal="right" data-reveal-delay="1">
                        <div className="hero-visual-shell">
                            <div className="hero-visual-grid"></div>
                            <div className="hero-visual-stage">
                                <div className="hero-signal-beam"></div>
                                <div className="hero-progress-panel">
                                    <div className="progress-panel-head">
                                        <span className="sheet-chip">Publishing Flow</span>
                                        <span className="progress-status">Live</span>
                                    </div>
                                    <div className="progress-track">
                                        <article className="progress-step step-submission">
                                            <strong>Submit</strong>
                                            <span>Start fast</span>
                                        </article>
                                        <article className="progress-step step-review">
                                            <strong>Review</strong>
                                            <span>Stay updated</span>
                                        </article>
                                        <article className="progress-step step-publish">
                                            <strong>Publish</strong>
                                            <span>Go live</span>
                                        </article>
                                    </div>
                                    <div className="progress-meter">
                                        <div className="progress-meter-bar"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="publishing-proof-grid">
                <div className="publishing-proof-inner">
                    {proofCards.map((card) => (
                        <article key={card.title} className="proof-card" data-reveal="zoom">
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PublishingExperience;
