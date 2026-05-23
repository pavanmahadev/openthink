import React from 'react';

const GovernanceRail = ({ governanceCards, correctionTracks }) => {
    return (
        <section className="policies-section-shell policies-governance-layout policies-reveal policies-parallax-panel" data-reveal data-parallax-speed="0.05">
            <div className="policies-governance-panel">
                <div className="policies-section-heading">
                    <span>Responsibility</span>
                    <h2>Disclosure, confidentiality, and post-publication accountability</h2>
                    <p>
                        Ethical publishing does not end at acceptance. It includes honest disclosure,
                        protected handling of manuscripts, and visible correction pathways after release.
                    </p>
                </div>

                <div className="policies-governance-grid">
                    {governanceCards.map((card) => (
                        <article
                            key={card.title}
                            className="policies-governance-card policies-hover-lift policies-parallax-layer"
                            data-parallax-speed="0.1"
                        >
                            <h3>{card.title}</h3>
                            <p>{card.body}</p>
                        </article>
                    ))}
                </div>
            </div>

            <aside className="policies-corrections-card policies-hover-lift policies-parallax-layer" data-parallax-speed="0.14">
                <p className="policies-corrections-kicker">Post-publication corrections</p>
                <div className="policies-correction-list">
                    {correctionTracks.map((track) => (
                        <div key={track.label} className="policies-correction-item">
                            <strong>{track.label}</strong>
                            <p>{track.description}</p>
                        </div>
                    ))}
                </div>
                <p className="policies-corrections-note">
                    All updates remain permanently connected to the original article through CrossMark
                    so the publication record stays transparent.
                </p>
            </aside>
        </section>
    );
};

export default GovernanceRail;
