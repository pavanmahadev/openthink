import React from 'react';

const ReviewFlow = ({ stages, decisions }) => {
    return (
        <section className="policies-section-shell policies-flow-layout policies-reveal policies-parallax-panel" data-reveal data-parallax-speed="0.05">
            <div className="policies-timeline-panel">
                <div className="policies-section-heading">
                    <span>Double-Blind Review</span>
                    <h2>A review path structured to reduce bias</h2>
                    <p>
                        Manuscripts move through a layered evaluation process so quality, novelty,
                        and evidence can be assessed with subject-matter depth.
                    </p>
                </div>

                <div className="policies-timeline">
                    {stages.map((stage) => (
                        <article key={stage.step} className="policies-timeline-item">
                            <div className="policies-timeline-step policies-parallax-layer" data-parallax-speed="0.18">{stage.step}</div>
                            <div className="policies-timeline-copy policies-hover-lift">
                                <h3>{stage.title}</h3>
                                <p>{stage.detail}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <aside className="policies-decisions-panel">
                <div className="policies-decision-stack">
                    {decisions.map((decision) => (
                        <article
                            key={decision.title}
                            className="policies-decision-card policies-hover-lift policies-parallax-layer"
                            data-parallax-speed="0.12"
                        >
                            <div className="policies-decision-head">
                                <h3>{decision.title}</h3>
                                <span>{decision.note}</span>
                            </div>
                            <p>{decision.body}</p>
                        </article>
                    ))}
                </div>
            </aside>
        </section>
    );
};

export default ReviewFlow;
