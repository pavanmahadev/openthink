import React from 'react';
import './CTA.css';

import { withHeroSection } from '../../../utils/routes';

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <div className="cta-parallax-orb orb-left" aria-hidden="true"></div>
                <div className="cta-parallax-orb orb-right" aria-hidden="true"></div>
                <div className="cta-parallax-line" aria-hidden="true"></div>
                <div className="cta-content">
                    <div className="cta-copy">
                        <span className="cta-eyebrow">Submission desk</span>
                        <h2 className="cta-title">Make your next submission feel launch-ready, not paperwork-heavy.</h2>
                        <p className="cta-subtitle">
                            Start a new manuscript journey or check a live review status through a cleaner, faster editorial flow.
                        </p>
                    </div>

                    <div className="cta-actions">
                        <div className="cta-actions-card">
                            <div className="cta-button-row">
                                <a href={withHeroSection('#/submit-paper')} className="btn-primary btn-large cta-btn">Submit</a>
                                <a href="#/submit-paper?panel=status" className="cta-btn cta-btn-secondary">Check Status</a>
                            </div>
                            <p className="cta-terms">Live editorial updates and status visibility stay within reach from first upload to final decision.</p>
                        </div>
                    </div>
                </div>
                <div className="cta-glow"></div>
            </div>
        </section>
    );
};

export default CTA;
