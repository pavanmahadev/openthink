import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const privacySections = [
    {
        title: 'Scope of this policy',
        body: 'This Privacy Policy describes how ResearchXplore may collect, use, store, and manage personal and submission-related information when people interact with the platform as visitors, authors, editors, reviewers, or institutional partners.'
    },
    {
        title: 'Information we may collect',
        body: 'We may collect information such as names, email addresses, affiliation details, manuscript metadata, submission records, communication history, and operational usage signals needed to support editorial workflows, service continuity, and platform administration.'
    },
    {
        title: 'How information is used',
        body: 'Collected information may be used to operate submission workflows, coordinate editorial handling, communicate with authors and users, respond to enquiries, maintain records, improve platform usability, and support publication-related services within the normal scope of ResearchXplore operations.'
    },
    {
        title: 'Editorial and submission records',
        body: 'Where manuscripts, author details, and review-stage communications are submitted through the platform, those records may be retained as part of the editorial process, quality control, compliance review, and publication administration.'
    },
    {
        title: 'Sharing and third-party services',
        body: 'We do not describe platform data as openly shared by default. Some information may be processed through service providers, operational tools, technical integrations, or workflow systems that support platform functionality, hosting, communication, or publication-related administration.'
    },
    {
        title: 'Data security and operational controls',
        body: 'ResearchXplore aims to use reasonable organisational and technical measures to protect stored information against misuse, loss, or unauthorised access. No digital platform can guarantee absolute security, but safeguarding submission and communication data remains an operational priority.'
    },
    {
        title: 'Retention and platform continuity',
        body: 'Information may be retained for as long as reasonably needed for editorial handling, operational continuity, legal compliance, recordkeeping, quality assurance, and service-related responsibilities connected to the platform.'
    },
    {
        title: 'User choices and contact',
        body: 'Users may contact ResearchXplore through official support channels with questions related to data handling, submission records, or platform privacy practices. Requests may be handled according to practical platform constraints, editorial obligations, and applicable legal requirements.'
    },
    {
        title: 'Policy updates',
        body: 'This Privacy Policy may be revised as the platform evolves, services change, or legal and operational requirements develop. The latest version published on ResearchXplore should be treated as the current governing version.'
    }
];

const privacyFacts = [
    { label: 'Data focus', value: 'Submission, communication, and platform-use records' },
    { label: 'Primary use', value: 'Editorial operations and service continuity' },
    { label: 'Access model', value: 'Role-based handling within platform workflows' }
];

const privacySignals = [
    'Clear data-handling language',
    'Editorial workflow context',
    'Built in the ResearchXplore palette'
];

const privacyStyles = `
.privacy-page {
    min-height: 100vh;
    background:
        linear-gradient(90deg, rgba(0, 65, 124, 0.04) 0, rgba(0, 65, 124, 0.04) 1px, transparent 1px, transparent 100%),
        linear-gradient(180deg, rgba(0, 197, 204, 0.06), rgba(255, 255, 255, 0) 18%),
        linear-gradient(180deg, #f8fbfd 0%, #ffffff 52%, #f7fafc 100%);
    background-size: 96px 100%, auto, auto;
}

.privacy-main {
    padding: var(--header-height) 1.25rem 3.5rem;
}

.privacy-shell {
    width: min(1160px, 100%);
    margin: 0 auto;
}

.privacy-hero {
    padding: 1.9rem 0 1.3rem;
}

.privacy-hero-grid {
    display: grid;
    grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.28fr);
    gap: 1.2rem;
    align-items: start;
}

.privacy-rail,
.privacy-hero-copy,
.privacy-section,
.privacy-bottom-note {
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(0, 65, 124, 0.08);
    box-shadow: 0 18px 42px rgba(12, 47, 92, 0.05);
}

.privacy-rail {
    position: sticky;
    top: calc(var(--header-height) + 1rem);
    display: grid;
    gap: 1rem;
    padding: 1rem;
    border-radius: 22px;
}

.privacy-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    width: fit-content;
    padding: 0.44rem 0.78rem;
    border-radius: 999px;
    background: rgba(0, 65, 124, 0.06);
    color: #00417c;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.privacy-kicker::before {
    content: '';
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: linear-gradient(135deg, #00c5cc, #00417c);
}

.privacy-rail h2 {
    margin: 0;
    color: #0f2740;
    font-size: 1.15rem;
    line-height: 1.05;
}

.privacy-rail p {
    margin: 0;
    color: #5b6d80;
    font-size: 0.88rem;
    line-height: 1.6;
}

.privacy-facts {
    display: grid;
    gap: 0.7rem;
}

.privacy-fact {
    display: grid;
    gap: 0.14rem;
}

.privacy-fact span {
    color: #6c8294;
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.privacy-fact strong {
    color: #17314d;
    font-size: 0.9rem;
    line-height: 1.45;
}

.privacy-hero-copy {
    display: grid;
    gap: 1rem;
    padding: 1.3rem;
    border-radius: 28px;
}

.privacy-title {
    margin: 0;
    color: #0f2740;
    font-size: clamp(2.25rem, 5vw, 4.35rem);
    line-height: 0.94;
    letter-spacing: -0.07em;
}

.privacy-title span {
    color: #00417c;
}

.privacy-lead {
    max-width: 66ch;
    color: #566676;
    font-size: 0.98rem;
    line-height: 1.72;
}

.privacy-signal-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
}

.privacy-signal {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 0.76rem;
    border-radius: 999px;
    background: rgba(0, 65, 124, 0.06);
    border: 1px solid rgba(0, 65, 124, 0.08);
    color: #17314d;
    font-size: 0.72rem;
    font-weight: 800;
}

.privacy-note {
    padding-left: 1rem;
    border-left: 3px solid #ffac00;
    color: #334556;
    font-size: 0.9rem;
    line-height: 1.65;
}

.privacy-content {
    display: grid;
    gap: 1rem;
    padding-top: 0.35rem;
}

.privacy-section {
    padding: 1.18rem 1.22rem;
    border-radius: 22px;
}

.privacy-section h2 {
    margin: 0 0 0.62rem;
    color: #0f2740;
    font-size: 1.12rem;
    letter-spacing: -0.03em;
}

.privacy-section p {
    margin: 0;
    color: #58697a;
    font-size: 0.95rem;
    line-height: 1.72;
}

.privacy-bottom-note {
    margin-top: 1rem;
    padding: 1rem 1.05rem;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(0, 65, 124, 0.06), rgba(0, 197, 204, 0.04));
    color: #344556;
    font-size: 0.9rem;
    line-height: 1.64;
}

@media (max-width: 980px) {
    .privacy-hero-grid {
        grid-template-columns: 1fr;
    }

    .privacy-rail {
        position: static;
    }
}

@media (max-width: 768px) {
    .privacy-main {
        padding: var(--header-height) 0.8rem 2.3rem;
    }

    .privacy-hero {
        padding: 1rem 0 1.05rem;
    }

    .privacy-hero-copy,
    .privacy-rail,
    .privacy-section {
        padding: 0.95rem;
        border-radius: 18px;
    }

    .privacy-title {
        font-size: clamp(1.95rem, 10vw, 3rem);
        line-height: 0.98;
    }

    .privacy-lead,
    .privacy-note,
    .privacy-section p,
    .privacy-rail p,
    .privacy-bottom-note {
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .privacy-section h2 {
        font-size: 1.02rem;
    }
}

@media (max-width: 520px) {
    .privacy-main {
        padding: var(--header-height) 0.6rem 2rem;
    }

    .privacy-title {
        font-size: clamp(1.75rem, 10vw, 2.4rem);
    }

    .privacy-kicker {
        font-size: 0.66rem;
        letter-spacing: 0.06em;
    }

    .privacy-lead,
    .privacy-note,
    .privacy-section p,
    .privacy-rail p,
    .privacy-bottom-note {
        font-size: 0.84rem;
    }
}
`;

const PrivacyPage = () => {
    useHashScroll({
        section: {
            hero: 'privacy-hero'
        }
    });

    return (
        <div className="privacy-page">
            <style>{privacyStyles}</style>
            <Header />
            <main className="privacy-main">
                <div className="privacy-shell">
                    <section className="privacy-hero" id="privacy-hero">
                        <div className="privacy-hero-grid">
                            <aside className="privacy-rail">
                                <span className="privacy-kicker">Privacy Policy</span>
                                <h2>How platform data is handled</h2>
                                <p>
                                    This page is structured as a cleaner policy brief, with key facts in the rail
                                    and the full privacy explanation in the main article column.
                                </p>

                                <div className="privacy-facts">
                                    {privacyFacts.map((fact) => (
                                        <div key={fact.label} className="privacy-fact">
                                            <span>{fact.label}</span>
                                            <strong>{fact.value}</strong>
                                        </div>
                                    ))}
                                </div>
                            </aside>

                            <div className="privacy-hero-copy">
                                <span className="privacy-kicker">ResearchXplore</span>
                                <h1 className="privacy-title">
                                    Privacy information written for a <span>real editorial platform</span>
                                </h1>
                                <p className="privacy-lead">
                                    ResearchXplore handles information in the context of manuscript submission,
                                    editorial coordination, user communication, and platform operations. This
                                    Privacy Policy explains that handling in a direct, readable format.
                                </p>

                                <div className="privacy-signal-row">
                                    {privacySignals.map((signal) => (
                                        <span key={signal} className="privacy-signal">{signal}</span>
                                    ))}
                                </div>

                                <p className="privacy-note">
                                    We frame privacy around practical platform use: what information may be collected,
                                    why it may be used, how it may be retained, and where it fits within the
                                    responsibilities of an editorial and publishing workflow.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="privacy-content">
                        {privacySections.map((section) => (
                            <article key={section.title} className="privacy-section">
                                <h2>{section.title}</h2>
                                <p>{section.body}</p>
                            </article>
                        ))}
                    </section>

                    <div className="privacy-bottom-note">
                        If ResearchXplore changes how services operate, how editorial workflows are handled, or how
                        platform records are managed, this Privacy Policy may be updated accordingly. The most recent
                        version published on the platform should be treated as the current version.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PrivacyPage;
