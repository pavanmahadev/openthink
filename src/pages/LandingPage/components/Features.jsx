import React, { useEffect, useState } from 'react';
import './Features.css';

const imageFrames = [
    {
        label: 'Research Wing',
        image:
            'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
        accent: 'Insight Stream',
        description: 'Early-stage research rooms where raw thinking sharpens into a direction teams can trust.'
    },
    {
        label: 'Company Roundtable',
        image:
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
        accent: 'Partner Signal',
        description: 'A focused conversation format that helps promising ideas feel partnership-ready fast.'
    },
    {
        label: 'Concept Review',
        image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
        accent: 'Review Mode',
        description: 'Concepts are pressure-tested visually and strategically before they ever meet a partner.'
    },
    {
        label: 'Pilot Match',
        image:
            'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
        accent: 'Trial Fit',
        description: 'Potential collaborations move into a smaller, smarter pilot path instead of vague follow-ups.'
    },
    {
        label: 'Partnership Track',
        image:
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
        accent: 'Momentum Lane',
        description: 'The strongest opportunities get framed with the clarity needed to become real commitments.'
    }
];

const proofPoints = [
    'We shape strong ideas into credible collaboration opportunities.',
    'From first outreach to structured tie-ups, the path stays clear.',
    'The goal is the right connection, not more noise.'
];

const partnerSignals = ['Industry Tie-Ups', 'Pilot Collaborations', 'Innovation Reviews'];

const Features = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeFrame = imageFrames[activeIndex];

    useEffect(() => {
        const rotation = window.setInterval(() => {
            setActiveIndex((current) => (current + 1) % imageFrames.length);
        }, 3600);

        return () => window.clearInterval(rotation);
    }, []);

    return (
        <section id="features" className="features">
            <div className="container">
                <div className="collaboration-showcase" data-reveal="zoom">
                    <div className="showcase-ambient ambient-left" aria-hidden="true"></div>
                    <div className="showcase-ambient ambient-right" aria-hidden="true"></div>
                    <div className="showcase-visual" data-reveal="left">
                        <div className="visual-glow glow-teal"></div>
                        <div className="visual-glow glow-gold"></div>
                        <div className="showcase-stage">
                            <div className="stage-frame stage-frame-back"></div>
                            <div className="stage-frame stage-frame-front"></div>
                            <div className="stage-meta">
                                <span>{activeFrame.accent}</span>
                                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                            </div>

                            <div key={activeFrame.label} className="stage-card stage-card-animated">
                                <div className="stage-card-media">
                                    <img src={activeFrame.image} alt={activeFrame.label} loading="lazy" />
                                </div>

                                <div className="stage-card-panel">
                                    <span className="stage-card-kicker">Featured pathway</span>
                                    <div className="stage-card-copy">
                                        <strong>{activeFrame.label}</strong>
                                        <p>{activeFrame.description}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="stage-footer">
                                <div className="stage-current" aria-hidden="true">
                                    <span className="stage-current-label">{activeFrame.label}</span>
                                    <span className="stage-current-count">
                                        {String(activeIndex + 1).padStart(2, '0')} / {String(imageFrames.length).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="stage-selector" aria-label="Featured collaboration views">
                                    {imageFrames.map((frame, index) => (
                                        <button
                                            key={frame.label}
                                            type="button"
                                            className={index === activeIndex ? 'selector-dot is-active' : 'selector-dot'}
                                            onClick={() => setActiveIndex(index)}
                                            aria-label={`Show ${frame.label}`}
                                            aria-pressed={index === activeIndex}
                                        >
                                            <span>{frame.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="stage-baseline" aria-hidden="true">
                                <span></span>
                            </div>
                        </div>
                    </div>

                    <div className="showcase-content" data-reveal="right" data-reveal-delay="1">
                        <span className="showcase-eyebrow">Collaboration Engine</span>
                        <h2 className="showcase-title">We turn standout ideas into serious company conversations.</h2>
                        <p className="showcase-copy">
                            OpenThink helps founders, researchers, and builders present strong ideas with the
                            clarity needed for real collaborations, brand tie-ups, and company-backed opportunities.
                        </p>

                        <div className="signal-row">
                            {partnerSignals.map((signal) => (
                                <span key={signal}>{signal}</span>
                            ))}
                        </div>

                        <div className="showcase-points">
                            {proofPoints.map((point) => (
                                <p key={point}>{point}</p>
                            ))}
                        </div>

                        <div className="showcase-callout">
                            <strong>Built for ideas worth backing</strong>
                            <span>Original work gets a sharper path to visible, high-value partnerships.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
