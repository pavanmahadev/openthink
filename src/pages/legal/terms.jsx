import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const sections = [
    {
        title: 'Acceptance of Terms',
        body: 'By accessing or using ResearchXplore, you agree to follow these Terms and Conditions, our editorial policies, and any submission requirements shown across the platform. If you do not agree, please do not use the service.'
    },
    {
        title: 'Platform Scope',
        body: 'ResearchXplore provides tools and workflows for manuscript submission, editorial coordination, publication support, and related research communication services. We may refine or update features, layouts, and workflows as the platform evolves.'
    },
    {
        title: 'Author Responsibilities',
        body: 'Authors are responsible for ensuring that submitted work is original, accurate, lawful, and ready for editorial review. Manuscripts must not contain misleading authorship claims, fabricated data, plagiarized material, or rights-protected content used without proper permission.'
    },
    {
        title: 'Submission and Review',
        body: 'Submission through ResearchXplore does not guarantee acceptance, publication, indexing, or review outcome. All papers remain subject to editorial screening, policy checks, reviewer evaluation, revision requests, and final publication decisions.'
    },
    {
        title: 'Fees and Payments',
        body: 'If publication, processing, or editorial support fees apply, those amounts will be communicated through the relevant workflow or support channel. Authors are expected to review fee details before completing payment. Paid services do not override editorial independence or acceptance standards.'
    },
    {
        title: 'Intellectual Property',
        body: 'Authors retain responsibility for the rights associated with the content they upload. By submitting material, you confirm that you have the authority to share it for editorial handling and publication-related evaluation. ResearchXplore branding, interface design, and platform materials remain protected by applicable intellectual property laws.'
    },
    {
        title: 'Privacy and Data Handling',
        body: 'We collect and process author, manuscript, and communication data only as needed to operate the platform, support editorial workflows, and maintain publication records. Personal data is handled in line with applicable privacy expectations and internal operational controls.'
    },
    {
        title: 'Accountability and Conduct',
        body: 'Users must not misuse the platform, interfere with its operation, attempt unauthorized access, upload harmful material, or use ResearchXplore for fraudulent, abusive, or unlawful purposes. We reserve the right to suspend access where misuse, policy violations, or security concerns are identified.'
    },
    {
        title: 'Limitations and Changes',
        body: 'ResearchXplore is provided on an as-available basis. While we aim for a reliable and professional service, we do not guarantee uninterrupted availability, error-free operation, or publication outcomes. We may revise these Terms and Conditions from time to time, and continued use of the platform after updates means you accept the revised terms.'
    }
];

const highlights = [
    'Classic, policy-first clarity',
    'Aligned with editorial review workflows',
    'Built in the ResearchXplore palette'
];

const quickFacts = [
    { label: 'Use of service', value: 'Submission and editorial workflow access' },
    { label: 'Primary audience', value: 'Authors, reviewers, editors, and institutions' },
    { label: 'Policy posture', value: 'Transparent, professional, publication-focused' }
];

const termsStyles = `
.terms-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at 12% 12%, rgba(0, 197, 204, 0.08), transparent 24%),
        radial-gradient(circle at 88% 16%, rgba(255, 172, 0, 0.12), transparent 24%),
        linear-gradient(180deg, #f8fbfd 0%, #ffffff 48%, #f7fafc 100%);
}

.terms-main {
    padding: var(--header-height) 1.25rem 3.5rem;
}

.terms-shell {
    width: min(1120px, 100%);
    margin: 0 auto;
}

.terms-hero {
    padding: 2rem 0 1.6rem;
}

.terms-hero-panel {
    position: relative;
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
    gap: 1.5rem;
    padding: 1.6rem;
    border-radius: 28px;
    border: 1px solid rgba(0, 65, 124, 0.1);
    background:
        linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(244, 249, 252, 0.96)),
        linear-gradient(180deg, rgba(0, 197, 204, 0.06), rgba(255, 255, 255, 0));
    box-shadow: 0 24px 58px rgba(12, 47, 92, 0.08);
}

.terms-hero-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
        linear-gradient(90deg, rgba(0, 65, 124, 0.04) 1px, transparent 1px),
        linear-gradient(rgba(0, 65, 124, 0.04) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.6), transparent 92%);
    pointer-events: none;
}

.terms-copy,
.terms-aside {
    position: relative;
    z-index: 1;
}

.terms-copy {
    display: grid;
    gap: 0.95rem;
    align-content: start;
}

.terms-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.58rem;
    width: fit-content;
    padding: 0.48rem 0.85rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(0, 65, 124, 0.12);
    color: #00417c;
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.terms-kicker::before {
    content: '';
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: linear-gradient(135deg, #00c5cc, #ffac00);
}

.terms-title {
    margin: 0;
    color: #0f2740;
    font-size: clamp(2.3rem, 5vw, 4.45rem);
    line-height: 0.94;
    letter-spacing: -0.07em;
}

.terms-title span {
    color: #00417c;
}

.terms-lead {
    max-width: 62ch;
    color: #556474;
    font-size: 0.98rem;
    line-height: 1.72;
}

.terms-pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
}

.terms-pill {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 0.78rem;
    border-radius: 999px;
    background: rgba(0, 65, 124, 0.06);
    border: 1px solid rgba(0, 65, 124, 0.08);
    color: #17314d;
    font-size: 0.74rem;
    font-weight: 800;
}

.terms-note {
    padding-left: 1rem;
    border-left: 3px solid #ffac00;
    color: #344556;
    font-size: 0.9rem;
    line-height: 1.65;
}

.terms-aside {
    display: grid;
    gap: 0.85rem;
    align-content: start;
}

.terms-aside-card {
    padding: 1rem;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 65, 124, 0.08);
    box-shadow: 0 14px 34px rgba(12, 47, 92, 0.06);
}

.terms-aside-card h2,
.terms-aside-card h3 {
    margin: 0 0 0.7rem;
    color: #0f2740;
    font-size: 0.98rem;
}

.terms-facts {
    display: grid;
    gap: 0.7rem;
}

.terms-fact {
    display: grid;
    gap: 0.18rem;
}

.terms-fact span {
    color: #698093;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.terms-fact strong {
    color: #17314d;
    font-size: 0.92rem;
    line-height: 1.45;
}

.terms-contact {
    color: #556474;
    font-size: 0.88rem;
    line-height: 1.6;
}

.terms-content {
    display: grid;
    gap: 1rem;
    padding-top: 0.6rem;
}

.terms-section {
    padding: 1.25rem 1.3rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid rgba(0, 65, 124, 0.08);
    box-shadow: 0 18px 42px rgba(12, 47, 92, 0.05);
}

.terms-section h2 {
    margin: 0 0 0.7rem;
    color: #0f2740;
    font-size: 1.16rem;
    letter-spacing: -0.03em;
}

.terms-section p {
    margin: 0;
    color: #556474;
    font-size: 0.95rem;
    line-height: 1.72;
}

.terms-bottom-note {
    margin-top: 1rem;
    padding: 1rem 1.1rem;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(0, 65, 124, 0.06), rgba(0, 197, 204, 0.04));
    border: 1px solid rgba(0, 65, 124, 0.08);
    color: #344556;
    font-size: 0.9rem;
    line-height: 1.65;
}

@media (max-width: 920px) {
    .terms-hero-panel {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .terms-main {
        padding: var(--header-height) 0.8rem 2.3rem;
    }

    .terms-hero {
        padding: 1rem 0 1.1rem;
    }

    .terms-hero-panel {
        gap: 1rem;
        padding: 1rem;
        border-radius: 20px;
    }

    .terms-title {
        font-size: clamp(2rem, 10vw, 3.1rem);
        line-height: 0.98;
    }

    .terms-lead,
    .terms-note,
    .terms-section p {
        font-size: 0.9rem;
        line-height: 1.62;
    }

    .terms-pill-row {
        gap: 0.45rem;
    }

    .terms-pill {
        font-size: 0.68rem;
        padding: 0.45rem 0.68rem;
    }

    .terms-aside-card,
    .terms-section {
        padding: 0.95rem;
        border-radius: 16px;
    }

    .terms-section h2 {
        font-size: 1.02rem;
    }
}

@media (max-width: 520px) {
    .terms-main {
        padding: var(--header-height) 0.6rem 2rem;
    }

    .terms-title {
        font-size: clamp(1.8rem, 10vw, 2.55rem);
    }

    .terms-kicker {
        font-size: 0.68rem;
        letter-spacing: 0.06em;
    }

    .terms-lead,
    .terms-note,
    .terms-section p,
    .terms-contact {
        font-size: 0.84rem;
    }

    .terms-bottom-note {
        padding: 0.9rem;
        font-size: 0.84rem;
    }
}
`;

const TermsPage = () => {
    useHashScroll({
        section: {
            hero: 'terms-hero'
        }
    });

    return (
        <div className="terms-page">
            <style>{termsStyles}</style>
            <Header />
            <main className="terms-main">
                <div className="terms-shell">
                    <section className="terms-hero" id="terms-hero">
                        <div className="terms-hero-panel">
                            <div className="terms-copy">
                                <span className="terms-kicker">Terms of Service</span>
                                <h1 className="terms-title">
                                    Clear service terms for a <span>credible publishing workflow</span>
                                </h1>
                                <p className="terms-lead">
                                    These Terms and Conditions explain how ResearchXplore may be used, what authors
                                    and users are responsible for, and how our platform supports submission,
                                    editorial handling, and publication-related services.
                                </p>
                                <div className="terms-pill-row">
                                    {highlights.map((item) => (
                                        <span key={item} className="terms-pill">{item}</span>
                                    ))}
                                </div>
                                <p className="terms-note">
                                    Continued use of ResearchXplore means you agree to operate within these terms,
                                    our editorial expectations, and the professional standards required for
                                    responsible academic publishing.
                                </p>
                            </div>

                            <aside className="terms-aside">
                                <div className="terms-aside-card">
                                    <h2>At a glance</h2>
                                    <div className="terms-facts">
                                        {quickFacts.map((fact) => (
                                            <div key={fact.label} className="terms-fact">
                                                <span>{fact.label}</span>
                                                <strong>{fact.value}</strong>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="terms-aside-card">
                                    <h3>Questions on policy?</h3>
                                    <p className="terms-contact">
                                        For clarification on platform use, editorial handling, or submission policy
                                        interpretation, please contact the ResearchXplore support team through the
                                        official platform communication channels.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </section>

                    <section className="terms-content">
                        {sections.map((section) => (
                            <article key={section.title} className="terms-section">
                                <h2>{section.title}</h2>
                                <p>{section.body}</p>
                            </article>
                        ))}
                    </section>

                    <div className="terms-bottom-note">
                        ResearchXplore may update these Terms and Conditions to reflect platform improvements,
                        workflow changes, legal requirements, or editorial policy updates. The latest published
                        version on the platform should be treated as the current governing version.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default TermsPage;
