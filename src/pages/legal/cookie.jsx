import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const sections = [
    {
        title: 'What this policy covers',
        body: 'This Cookie Policy explains how ResearchXplore may use cookies and similar technologies to support platform performance, improve usability, understand traffic patterns, and maintain basic operational functionality across the site.'
    },
    {
        title: 'What cookies are',
        body: 'Cookies are small data files placed on a browser or device when a website is visited. They can help remember session settings, understand usage behaviour, support preferences, and improve the consistency of the browsing experience.'
    },
    {
        title: 'How ResearchXplore may use cookies',
        body: 'We may use cookies to keep the platform functioning properly, support navigation across pages, understand general interaction trends, improve interface decisions, and maintain service reliability for visitors, authors, editors, and partners.'
    },
    {
        title: 'Types of cookies we may use',
        body: 'These may include essential cookies required for core site operation, performance or analytics cookies that help us understand how pages are used, and preference cookies that support a smoother browsing experience. We do not frame cookies as replacing formal privacy controls or editorial safeguards.'
    },
    {
        title: 'Third-party technologies',
        body: 'Some services, integrations, or embedded resources may set or rely on their own cookies or similar tracking methods. Where third-party tools are used, their data handling and browser behaviour may be governed by their own policies as well as our platform choices.'
    },
    {
        title: 'Managing cookie settings',
        body: 'Most browsers allow users to view, block, clear, or restrict cookies through browser settings. Disabling certain cookies may affect how some parts of the platform function, including form behaviour, navigation continuity, or performance-related features.'
    },
    {
        title: 'Policy updates',
        body: 'ResearchXplore may update this Cookie Policy to reflect platform improvements, legal requirements, or service changes. The latest version published on the platform should be treated as the current reference version.'
    }
];

const cookieFacts = [
    { label: 'Primary purpose', value: 'Usability, performance, and site continuity' },
    { label: 'Applies to', value: 'Visitors, authors, editors, reviewers, and partners' },
    { label: 'User control', value: 'Managed through browser-level cookie settings' }
];

const cookieStyles = `
.cookie-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at 10% 14%, rgba(0, 197, 204, 0.08), transparent 24%),
        radial-gradient(circle at 88% 14%, rgba(255, 172, 0, 0.12), transparent 22%),
        linear-gradient(180deg, #f8fbfd 0%, #ffffff 50%, #f7fafc 100%);
}

.cookie-main {
    padding: var(--header-height) 1.25rem 3.5rem;
}

.cookie-shell {
    width: min(1120px, 100%);
    margin: 0 auto;
}

.cookie-hero {
    padding: 2rem 0 1.5rem;
}

.cookie-hero-panel {
    display: grid;
    grid-template-columns: minmax(0, 1.18fr) minmax(260px, 0.82fr);
    gap: 1.4rem;
    padding: 1.55rem;
    border-radius: 28px;
    border: 1px solid rgba(0, 65, 124, 0.1);
    background:
        linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(244, 249, 252, 0.96)),
        linear-gradient(180deg, rgba(0, 197, 204, 0.05), rgba(255, 255, 255, 0));
    box-shadow: 0 24px 58px rgba(12, 47, 92, 0.08);
}

.cookie-copy,
.cookie-aside {
    display: grid;
    gap: 0.9rem;
    align-content: start;
}

.cookie-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    width: fit-content;
    padding: 0.48rem 0.82rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(0, 65, 124, 0.12);
    color: #00417c;
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.cookie-kicker::before {
    content: '';
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: linear-gradient(135deg, #00c5cc, #ffac00);
}

.cookie-title {
    margin: 0;
    color: #0f2740;
    font-size: clamp(2.25rem, 5vw, 4.3rem);
    line-height: 0.95;
    letter-spacing: -0.07em;
}

.cookie-title span {
    color: #00417c;
}

.cookie-lead {
    max-width: 62ch;
    color: #566575;
    font-size: 0.98rem;
    line-height: 1.72;
}

.cookie-note {
    padding-left: 1rem;
    border-left: 3px solid #ffac00;
    color: #324556;
    font-size: 0.9rem;
    line-height: 1.65;
}

.cookie-side-card,
.cookie-section,
.cookie-bottom-note {
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid rgba(0, 65, 124, 0.08);
    box-shadow: 0 18px 42px rgba(12, 47, 92, 0.05);
}

.cookie-side-card {
    padding: 1rem;
    border-radius: 18px;
}

.cookie-side-card h2,
.cookie-side-card h3 {
    margin: 0 0 0.7rem;
    color: #0f2740;
    font-size: 0.98rem;
}

.cookie-facts {
    display: grid;
    gap: 0.7rem;
}

.cookie-fact {
    display: grid;
    gap: 0.15rem;
}

.cookie-fact span {
    color: #6a8194;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.cookie-fact strong {
    color: #17314d;
    font-size: 0.92rem;
    line-height: 1.45;
}

.cookie-side-card p {
    margin: 0;
    color: #58697b;
    font-size: 0.88rem;
    line-height: 1.6;
}

.cookie-content {
    display: grid;
    gap: 1rem;
    padding-top: 0.55rem;
}

.cookie-section {
    padding: 1.2rem 1.25rem;
    border-radius: 22px;
}

.cookie-section h2 {
    margin: 0 0 0.65rem;
    color: #0f2740;
    font-size: 1.14rem;
    letter-spacing: -0.03em;
}

.cookie-section p {
    margin: 0;
    color: #576879;
    font-size: 0.95rem;
    line-height: 1.72;
}

.cookie-bottom-note {
    margin-top: 1rem;
    padding: 1rem 1.08rem;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(0, 65, 124, 0.06), rgba(0, 197, 204, 0.04));
    color: #344556;
    font-size: 0.9rem;
    line-height: 1.64;
}

@media (max-width: 920px) {
    .cookie-hero-panel {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .cookie-main {
        padding: var(--header-height) 0.8rem 2.3rem;
    }

    .cookie-hero {
        padding: 1rem 0 1.05rem;
    }

    .cookie-hero-panel {
        padding: 1rem;
        gap: 1rem;
        border-radius: 20px;
    }

    .cookie-title {
        font-size: clamp(1.95rem, 10vw, 3rem);
        line-height: 0.98;
    }

    .cookie-lead,
    .cookie-note,
    .cookie-section p,
    .cookie-side-card p {
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .cookie-side-card,
    .cookie-section {
        padding: 0.95rem;
        border-radius: 16px;
    }

    .cookie-section h2 {
        font-size: 1.02rem;
    }
}

@media (max-width: 520px) {
    .cookie-main {
        padding: var(--header-height) 0.6rem 2rem;
    }

    .cookie-title {
        font-size: clamp(1.75rem, 10vw, 2.45rem);
    }

    .cookie-kicker {
        font-size: 0.68rem;
        letter-spacing: 0.06em;
    }

    .cookie-lead,
    .cookie-note,
    .cookie-section p,
    .cookie-side-card p,
    .cookie-bottom-note {
        font-size: 0.84rem;
    }
}
`;

const CookiePage = () => {
    useHashScroll({
        section: {
            hero: 'cookie-hero'
        }
    });

    return (
        <div className="cookie-page">
            <style>{cookieStyles}</style>
            <Header />
            <main className="cookie-main">
                <div className="cookie-shell">
                    <section className="cookie-hero" id="cookie-hero">
                        <div className="cookie-hero-panel">
                            <div className="cookie-copy">
                                <span className="cookie-kicker">Cookie Policy</span>
                                <h1 className="cookie-title">
                                    Clear browser-data guidance for a <span>cleaner platform experience</span>
                                </h1>
                                <p className="cookie-lead">
                                    This Cookie Policy explains how ResearchXplore may use cookies and related
                                    browser technologies to support usability, platform performance, and
                                    a consistent user experience across the site.
                                </p>
                                <p className="cookie-note">
                                    We describe cookies as an operational support layer, not as a substitute for
                                    privacy controls, editorial integrity, or responsible data-handling practices.
                                </p>
                            </div>

                            <aside className="cookie-aside">
                                <div className="cookie-side-card">
                                    <h2>At a glance</h2>
                                    <div className="cookie-facts">
                                        {cookieFacts.map((fact) => (
                                            <div key={fact.label} className="cookie-fact">
                                                <span>{fact.label}</span>
                                                <strong>{fact.value}</strong>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="cookie-side-card">
                                    <h3>Managing cookies</h3>
                                    <p>
                                        Browser settings usually allow users to inspect, remove, block, or
                                        restrict cookies. Some features may behave differently when cookie
                                        controls are disabled.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </section>

                    <section className="cookie-content">
                        {sections.map((section) => (
                            <article key={section.title} className="cookie-section">
                                <h2>{section.title}</h2>
                                <p>{section.body}</p>
                            </article>
                        ))}
                    </section>

                    <div className="cookie-bottom-note">
                        Continued use of ResearchXplore after policy updates means the latest published Cookie
                        Policy applies to your use of the platform, subject to any browser-level settings you choose.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CookiePage;
