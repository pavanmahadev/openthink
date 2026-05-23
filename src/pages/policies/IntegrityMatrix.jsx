import React from 'react';

const IntegrityMatrix = ({ signals }) => {
    return (
        <section className="policies-section-shell policies-reveal policies-parallax-panel" data-reveal data-parallax-speed="0.06">
            <div className="policies-section-heading">
                <span>Research Integrity</span>
                <h2>Three non-negotiables at the foundation of review</h2>
                <p>
                    The ethics screen is designed to catch misconduct early and make expectations
                    unmistakable before peer review deepens.
                </p>
            </div>

            <div className="policies-integrity-grid">
                {signals.map((signal) => (
                    <article
                        key={signal.title}
                        className="policies-integrity-card policies-hover-lift policies-parallax-layer"
                        data-parallax-speed="0.12"
                    >
                        <p className="policies-card-tag">{signal.tag}</p>
                        <h3>{signal.title}</h3>
                        <p>{signal.body}</p>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default IntegrityMatrix;
