import React from 'react';
import './flow.css';

const openingSteps = [
    {
        step: '01',
        title: 'Author Submits Paper',
        body: 'The manuscript enters the system with its core metadata, author information, and tracking ID.'
    },
    {
        step: '02',
        title: 'Preliminary Review',
        body: 'The paper is screened for originality, quality, formatting readiness, and journal alignment.'
    }
];

const rejectionPath = {
    label: 'Rejected Path',
    title: 'Desk Rejection',
    body: 'If the paper does not meet the preliminary requirements or fails originality checks, it stops here.'
};

const acceptedSteps = [
    {
        step: '03',
        title: 'Accepted for Review',
        body: 'Original and suitable submissions move ahead into the formal editorial workflow.',
        tone: 'neutral'
    },
    {
        step: '04',
        title: 'Editorial Board Review',
        body: 'Editors examine the article, request revisions if needed, and guide the decision process.',
        tone: 'accent-red'
    },
    {
        step: '05',
        title: 'Final Decision',
        body: 'The author receives the official outcome and next-step instructions.',
        tone: 'brand-dark'
    },
    {
        step: '06',
        title: 'Copyright Form and Fees',
        body: 'The accepted paper moves into rights confirmation and final publication formalities.',
        tone: 'brand-teal'
    },
    {
        step: '07',
        title: 'Final Paper and Certificates',
        body: 'Final files are prepared, approved, and sent to the author with completion documents.',
        tone: 'neutral'
    },
    {
        step: '08',
        title: 'Published Online',
        body: 'The article is released online and made openly accessible to readers worldwide.',
        tone: 'accent-yellow'
    }
];

const Flow = () => {
    return (
        <section className="clear-flow-section">
            <div className="clear-flow-inner">
                <div className="clear-flow-header">
                    <span className="clear-flow-kicker">Process Flow</span>
                    <h2 className="clear-flow-title">The publishing path, mapped in full</h2>
                    <p className="clear-flow-subtitle">
                        The workflow starts with submission and screening, then splits into a decision branch.
                        Strong papers continue through editorial review and move toward online publication.
                    </p>
                </div>

                <div className="clear-flow-main">
                    <div className="clear-flow-spine">
                        {openingSteps.map((item) => (
                            <article key={item.step} className="clear-flow-card clear-flow-card-intro">
                                <div className="clear-flow-card-index">
                                    <span>{item.step}</span>
                                </div>
                                <div className="clear-flow-card-body">
                                    <span className="clear-flow-step">Step {item.step}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.body}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="clear-flow-branch">
                        <div className="clear-flow-lane clear-flow-lane-rejected">
                            <div className="clear-flow-lane-header">{rejectionPath.label}</div>
                            <article className="clear-flow-card neutral clear-flow-card-compact">
                                <div className="clear-flow-card-body">
                                    <span className="clear-flow-step">Decision</span>
                                    <h3>{rejectionPath.title}</h3>
                                    <p>{rejectionPath.body}</p>
                                </div>
                            </article>
                        </div>

                        <div className="clear-flow-lane clear-flow-lane-accepted">
                            <div className="clear-flow-lane-header">Accepted Path</div>
                            {acceptedSteps.map((item) => (
                                <article key={item.step} className={`clear-flow-card ${item.tone}`}>
                                    <div className="clear-flow-card-index">
                                        <span>{item.step}</span>
                                    </div>
                                    <div className="clear-flow-card-body">
                                        <span className="clear-flow-step">Step {item.step}</span>
                                        <h3>{item.title}</h3>
                                        <p>{item.body}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Flow;
