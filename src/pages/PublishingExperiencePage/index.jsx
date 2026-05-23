import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import IndexingPartnersSection from '../../components/common/IndexingPartnersSection';
import PublishingAdvantage from '../LandingPage/components/PublishingAdvantage';
import './PublishingExperiencePage.css';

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

const PublishingExperiencePage = () => {
    return (
        <div className="publishing-page">
            <Header />
            <main className="publishing-page-main">
                <section className="publishing-hero-page">
                    <div className="publishing-hero-inner">
                        <div className="publishing-hero-copy">
                            <span className="publishing-hero-eyebrow">OpenThink Publishing Experience</span>
                            <h1>Publishing that feels clear, fast, and current.</h1>
                            <p>Short steps. Live updates. Less friction.</p>

                            <div className="publishing-hero-highlights">
                                {highlights.map((highlight) => (
                                    <span key={highlight}>{highlight}</span>
                                ))}
                            </div>

                            <div className="publishing-hero-actions">
                                <a href="#/" className="btn-secondary btn-large hero-link-button">
                                    Back to Home
                                </a>
                                <a href="#/publishing" className="btn-primary btn-large hero-link-button">
                                    Explore Publishing
                                </a>
                            </div>
                        </div>

                        <div className="publishing-hero-visual" aria-hidden="true">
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
                </section>

                <section className="publishing-proof-grid">
                    <div className="publishing-proof-inner">
                        {proofCards.map((card) => (
                            <article key={card.title} className="proof-card">
                                <h2>{card.title}</h2>
                                <p>{card.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <PublishingAdvantage />
                <IndexingPartnersSection />

                <section className="publishing-final-cta">
                    <div className="publishing-final-shell">
                        <span className="final-cta-eyebrow">Built for better publishing</span>
                        <h2>Share your work without the usual slowdown.</h2>
                        <p>Clean flow. Clear status. Better momentum.</p>
                        <a href="#/" className="btn-primary btn-large final-cta-button">
                            Return to Main Site
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default PublishingExperiencePage;
