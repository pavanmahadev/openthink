import React from 'react';
import './PublishingTeam.css';

const supportSteps = [
    {
        value: '01',
        title: 'Editorial guidance',
        description: 'We help shape structure, polish clarity, and strengthen the way your paper is presented.'
    },
    {
        value: '02',
        title: 'Submission support',
        description: 'From formatting to final readiness, our team helps reduce friction before you submit.'
    },
    {
        value: '03',
        title: 'Recognition pathway',
        description: 'Great work deserves visibility. We help position your research to be seen, cited, and respected.'
    }
];

const PublishingTeam = () => {
    return (
        <section className="publishing-team">
            <div className="container">
                <div className="team-panel" data-reveal="zoom">
                    <div className="team-ambient ambient-top" aria-hidden="true"></div>
                    <div className="team-ambient ambient-bottom" aria-hidden="true"></div>
                    <div className="team-copy" data-reveal="left">
                        <span className="team-eyebrow">Dedicated Publishing Team</span>
                        <h2 className="team-title">A sharper path from finished paper to real recognition.</h2>
                        <p className="team-description">
                            Behind every strong submission is a team that knows how research should read, feel, and
                            land. We support people through the publishing journey with focused help on quality,
                            presentation, and momentum, so good work does not get lost after the final draft.
                        </p>

                        <div className="team-signals">
                            <span>Paper polishing</span>
                            <span>Journal readiness</span>
                            <span>Recognition support</span>
                        </div>
                    </div>

                    <div className="team-visual" data-reveal="right" data-reveal-delay="1">
                        <div className="team-grid">
                            {supportSteps.map((step) => (
                                <article key={step.value} className="team-card">
                                    <span className="team-card-number">{step.value}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </article>
                            ))}
                        </div>

                        <div className="team-floating-note note-left">
                            <strong>Human support</strong>
                            <span>Not just tools. Real guidance where it matters.</span>
                        </div>

                        <div className="team-floating-note note-right">
                            <strong>Built for visibility</strong>
                            <span>Helping strong research feel ready for the world outside the draft.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PublishingTeam;
