import React from 'react';

const PolicyHero = ({ highlights, facts }) => {
    return (
        <section className="policies-hero policies-reveal" data-reveal id="policies-hero">
            <div className="policies-hero-panel policies-parallax-panel" data-parallax-speed="0.08">
                <div className="policies-hero-copy policies-parallax-layer policies-parallax-layer-deep" data-parallax-speed="0.16">
                    <span className="policies-kicker">Editorial and Ethics Policies</span>
                    <h1 className="policies-title">
                        Publishing standards built for <span>trust, rigor, and transparency</span>
                    </h1>
                    <p className="policies-lead">
                        ResearchXplore follows a policy framework shaped around research integrity,
                        confidential review, accountable editorial judgment, and traceable corrections
                        after publication.
                    </p>

                    <div className="policies-pill-row">
                        {highlights.map((item) => (
                            <span key={item} className="policies-pill">{item}</span>
                        ))}
                    </div>

                    <div className="policies-promise">
                        <strong>The guiding principle:</strong> protect the scientific record first, then
                        design every editorial step around fairness, verification, and transparent follow-through.
                    </div>
                </div>

                <aside className="policies-hero-aside policies-parallax-layer" data-parallax-speed="0.22">
                    <div className="policies-fact-card policies-hover-lift">
                        <p className="policies-fact-heading">At a glance</p>
                        <div className="policies-fact-list">
                            {facts.map((fact) => (
                                <div key={fact.label} className="policies-fact-item">
                                    <span>{fact.label}</span>
                                    <strong>{fact.value}</strong>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="policies-signal-card policies-hover-lift">
                        <span className="policies-signal-dot"></span>
                        Every submission is screened with AI-assisted detection tools before it advances.
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default PolicyHero;
