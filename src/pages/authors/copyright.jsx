import React, { useEffect } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const rightsCards = [
    {
        title: 'Public rights',
        body: 'Anyone can read, download, copy, distribute, print, and search the full text of published articles.'
    },
    {
        title: 'Adaptation',
        body: 'Others may remix, reuse, and build on the work, including for commercial use, as long as attribution is clear.'
    },
    {
        title: 'Attribution',
        body: 'Credit to the original author(s), ResearchXplore, and a link to the CC BY 4.0 license must stay attached.'
    }
];

const archiveStages = [
    {
        label: 'Pre-print',
        note: 'Before peer review',
        body: 'Authors can share the manuscript draft before editorial or reviewer feedback begins.'
    },
    {
        label: 'Accepted manuscript',
        note: 'Post-review version',
        body: 'Authors can archive the accepted version after peer review and before final production formatting.'
    },
    {
        label: 'Version of record',
        note: 'Final ResearchXplore PDF',
        body: 'Authors are also encouraged to share the final formatted version published by ResearchXplore.'
    }
];

const copyrightStyles = `
.copyright-page {
    --copyright-brand-navy: #00417c;
    --copyright-brand-teal: #00c5cc;
    --copyright-brand-orange: #ffac00;
    --copyright-brand-red: #ff4b1f;
    --copyright-ink: #10233b;
    --copyright-muted: #5b6878;
    --copyright-surface: #ffffff;
    --copyright-surface-soft: #fbfdff;
    --copyright-surface-tint: #f4fbfc;
    --copyright-line: rgba(0, 65, 124, 0.07);
    min-height: 100vh;
    background: linear-gradient(180deg, #fcfeff 0%, #f7fbfd 100%);
    color: var(--copyright-ink);
}

.copyright-main {
    padding: calc(var(--header-height) + 1.5rem) 1.25rem 4rem;
}

.copyright-shell {
    width: min(1140px, 100%);
    margin: 0 auto;
    display: grid;
    gap: 1.15rem;
}

.copyright-hero,
.copyright-section,
.copyright-footer-note {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    border: 1px solid var(--copyright-line);
    box-shadow: 0 10px 22px rgba(0, 65, 124, 0.03);
}

.copyright-hero {
    padding: 1.5rem;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(250, 253, 255, 0.98));
}

.copyright-hero::before,
.copyright-section::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.copyright-hero::before {
    background: linear-gradient(180deg, rgba(0, 197, 204, 0.035), transparent 38%);
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.5), transparent 90%);
}

.copyright-hero-grid,
.copyright-license-grid,
.copyright-repo-grid {
    position: relative;
    z-index: 1;
}

.copyright-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.55fr);
    gap: 1.1rem;
    align-items: start;
}

.copyright-kicker,
.copyright-section-label,
.copyright-chip {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 0.42rem 0.78rem;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.copyright-kicker,
.copyright-section-label {
    color: var(--copyright-brand-navy);
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(0, 65, 124, 0.06);
}

.copyright-copy {
    display: grid;
    gap: 0.95rem;
}

.copyright-copy-support {
    width: min(420px, 100%);
}

.copyright-title {
    margin: 0;
    max-width: 11ch;
    color: var(--copyright-ink);
    font-size: clamp(2.65rem, 6vw, 4.85rem);
    line-height: 0.92;
    letter-spacing: -0.07em;
}

.copyright-title span {
    color: var(--copyright-brand-navy);
}

.copyright-lead {
    margin: 0;
    max-width: 62ch;
    color: var(--copyright-muted);
    font-size: 0.98rem;
    line-height: 1.8;
}

.copyright-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
}

.copyright-chip {
    color: var(--copyright-brand-navy);
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(0, 65, 124, 0.06);
}

.copyright-actions {
    display: grid;
    gap: 0.8rem;
    width: 100%;
}

.copyright-submit-callout {
    display: grid;
    gap: 0.75rem;
    padding: 1rem;
    border-radius: 24px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 252, 254, 0.98));
    border: 1px solid var(--copyright-line);
    box-shadow: none;
}

.copyright-submit-column {
    display: grid;
    gap: 0.8rem;
    align-content: start;
}

.copyright-submit-copy {
    display: grid;
    gap: 0.3rem;
}

.copyright-submit-copy strong {
    color: var(--copyright-ink);
    font-size: 1rem;
    letter-spacing: -0.02em;
}

.copyright-submit-copy p {
    margin: 0;
    color: var(--copyright-muted);
    font-size: 0.92rem;
    line-height: 1.65;
}

.copyright-download-wrap {
    position: relative;
    isolation: isolate;
    display: grid;
    gap: 0.45rem;
    padding: 0.95rem;
    overflow: visible;
    border-radius: 22px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(244, 251, 252, 0.98));
    border: 1px solid var(--copyright-line);
    box-shadow: none;
}

.copyright-download-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 22px;
    background: linear-gradient(90deg, rgba(0, 197, 204, 0.045), transparent 58%);
    opacity: 1;
    pointer-events: none;
    z-index: 0;
}

.copyright-download-label {
    color: var(--copyright-brand-navy);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.copyright-download,
.copyright-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 0.82rem 1.1rem;
    border-radius: 16px;
    font-weight: 700;
    transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
}

.copyright-download {
    position: relative;
    z-index: 1;
    width: 100%;
    color: #ffffff;
    background: linear-gradient(135deg, #2d6ca3, #4d90bf);
    box-shadow: 0 10px 20px rgba(45, 108, 163, 0.16);
    cursor: pointer;
    padding-right: 1.1rem;
}

.copyright-download-pointer {
    position: absolute;
    right: 1.8rem;
    top: 78%;
    width: 38px;
    height: 48px;
    background: var(--copyright-brand-teal);
    clip-path: polygon(0 0, 0 100%, 30% 74%, 48% 100%, 63% 93%, 44% 64%, 76% 64%);
    transform: rotate(-12deg);
    transform-origin: 0% 0%;
    filter: drop-shadow(0 6px 14px rgba(0, 65, 124, 0.2));
    pointer-events: none;
    z-index: 2;
    transition: transform 0.22s ease, filter 0.35s ease, background-color 0.35s ease;
    animation: copyrightPointerShift 3.2s steps(1, end) infinite, copyrightPointerBob 1.6s ease-in-out infinite;
}

.copyright-download:hover {
    background: linear-gradient(135deg, #245f92, #4284b1);
    box-shadow: 0 12px 22px rgba(45, 108, 163, 0.18);
}

.copyright-download-wrap:hover .copyright-download-pointer {
    transform: rotate(-10deg) scale(1.1);
    filter: drop-shadow(0 8px 18px rgba(0, 65, 124, 0.24));
}

.copyright-download-wrap:hover::after {
    background: linear-gradient(90deg, rgba(0, 197, 204, 0.07), transparent 60%);
}

.copyright-secondary {
    color: var(--copyright-brand-navy);
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid var(--copyright-line);
    width: fit-content;
}

.copyright-download:hover,
.copyright-secondary:hover {
    transform: translateY(-2px);
}

.copyright-aside {
    display: grid;
    gap: 0.8rem;
}

.copyright-aside-card {
    padding: 1rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid var(--copyright-line);
}

.copyright-aside-card h2,
.copyright-aside-card h3 {
    margin: 0 0 0.55rem;
    color: var(--copyright-ink);
    font-size: 1rem;
}

.copyright-aside-card p {
    margin: 0;
    color: var(--copyright-muted);
    font-size: 0.9rem;
    line-height: 1.65;
}

.copyright-mini-facts {
    display: grid;
    gap: 0.8rem;
}

.copyright-mini-facts div {
    display: grid;
    gap: 0.18rem;
}

.copyright-mini-facts span {
    color: var(--copyright-brand-navy);
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}

.copyright-mini-facts strong {
    color: var(--copyright-ink);
    font-size: 0.92rem;
    line-height: 1.45;
}

.copyright-section {
    padding: 1.35rem;
    background: rgba(255, 255, 255, 0.96);
}

.copyright-section::before {
    background: linear-gradient(180deg, rgba(0, 197, 204, 0.03), transparent 30%);
}

.copyright-section-heading {
    display: grid;
    gap: 0.7rem;
    margin-bottom: 1rem;
}

.copyright-section-heading h2,
.copyright-license-card h3,
.copyright-policy-card h3,
.copyright-stage-card h3 {
    margin: 0;
    color: var(--copyright-ink);
    letter-spacing: -0.03em;
}

.copyright-section-heading h2 {
    font-size: clamp(1.65rem, 3vw, 2.35rem);
}

.copyright-section-heading p,
.copyright-license-card p,
.copyright-policy-card p,
.copyright-stage-card p,
.copyright-footer-note {
    margin: 0;
    color: var(--copyright-muted);
    font-size: 0.95rem;
    line-height: 1.72;
}

.copyright-license-grid,
.copyright-policy-grid,
.copyright-stage-stack {
    display: grid;
    gap: 0.9rem;
}

.copyright-license-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.copyright-license-card,
.copyright-policy-card,
.copyright-stage-card {
    padding: 1rem;
    border-radius: 22px;
    background: var(--copyright-surface-tint);
    border: 1px solid rgba(0, 65, 124, 0.06);
    box-shadow: none;
}

.copyright-license-card {
    display: grid;
    gap: 0.7rem;
}

.copyright-policy-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.copyright-stage-card {
    display: grid;
    gap: 0.35rem;
}

.copyright-stage-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
}

.copyright-stage-head span {
    display: inline-flex;
    align-items: center;
    padding: 0.34rem 0.55rem;
    border-radius: 999px;
    background: rgba(0, 197, 204, 0.10);
    color: var(--copyright-brand-navy);
    font-size: 0.72rem;
    font-weight: 800;
}

.copyright-footer-note {
    padding: 1rem 1.1rem;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 252, 253, 0.98));
    border: 1px solid var(--copyright-line);
}

@keyframes copyrightPointerShift {
    0% {
        background: var(--copyright-brand-teal);
    }

    25% {
        background: var(--copyright-brand-navy);
    }

    50% {
        background: var(--copyright-brand-orange);
    }

    75% {
        background: var(--copyright-brand-red);
    }

    100% {
        background: var(--copyright-brand-teal);
    }
}

@keyframes copyrightPointerBob {
    0% {
        transform: rotate(-12deg);
    }

    50% {
        transform: rotate(-8deg) scale(1.08) translate(-2px, 2px);
    }

    100% {
        transform: rotate(-12deg);
    }
}

@media (max-width: 960px) {
    .copyright-hero-grid,
    .copyright-license-grid,
    .copyright-policy-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .copyright-main {
        padding: calc(var(--header-height) + 0.9rem) 0.8rem 2.5rem;
    }

    .copyright-shell {
        gap: 1rem;
    }

    .copyright-hero,
    .copyright-section,
    .copyright-footer-note {
        border-radius: 22px;
    }

    .copyright-hero,
    .copyright-section {
        padding: 1rem;
    }

    .copyright-title {
        font-size: clamp(2.05rem, 10vw, 3.25rem);
    }

    .copyright-lead,
    .copyright-section-heading p,
    .copyright-license-card p,
    .copyright-policy-card p,
    .copyright-stage-card p,
    .copyright-footer-note,
    .copyright-aside-card p {
        font-size: 0.89rem;
        line-height: 1.64;
    }

    .copyright-stage-head {
        align-items: flex-start;
        flex-direction: column;
    }
}

@media (max-width: 520px) {
    .copyright-main {
        padding: calc(var(--header-height) + 0.7rem) 0.65rem 2rem;
    }

    .copyright-kicker,
    .copyright-section-label,
    .copyright-chip {
        font-size: 0.66rem;
        letter-spacing: 0.06em;
    }

    .copyright-download,
    .copyright-secondary {
        width: 100%;
    }
}
`;

const CopyrightPage = () => {
    useHashScroll({
        section: {
            hero: 'copyright-hero'
        }
    });

    useEffect(() => {
        document.title = 'Copyright, Licensing, and Open Access Rights | ResearchXplore';
    }, []);

    return (
        <div className="copyright-page">
            <style>{copyrightStyles}</style>
            <Header />
            <main className="copyright-main">
                <div className="copyright-shell">
                    <section className="copyright-hero" id="copyright-hero">
                        <div className="copyright-hero-grid">
                            <div className="copyright-copy">
                                <span className="copyright-kicker">Author Rights</span>
                                <h1 className="copyright-title">
                                    Keep your rights. Share your work. <span>Stay openly cited.</span>
                                </h1>
                                <p className="copyright-lead">
                                    ResearchXplore is a Gold Open Access journal. That means the paper should travel,
                                    be reused, get cited, and stay linked to you without the usual copyright drama.
                                </p>
                                <div className="copyright-chip-row">
                                    <span className="copyright-chip">Gold Open Access</span>
                                    <span className="copyright-chip">CC BY 4.0</span>
                                    <span className="copyright-chip">Author keeps copyright</span>
                                </div>
                                <div className="copyright-copy-support">
                                    <div className="copyright-aside-card">
                                        <h2>Quick rights snapshot</h2>
                                        <div className="copyright-mini-facts">
                                            <div>
                                                <span>Ownership</span>
                                                <strong>Authors retain full copyright</strong>
                                            </div>
                                            <div>
                                                <span>Publisher grant</span>
                                                <strong>Non-exclusive license to publish</strong>
                                            </div>
                                            <div>
                                                <span>Sharing</span>
                                                <strong>Repository posting allowed at every stage</strong>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <aside className="copyright-aside">
                                <div className="copyright-submit-column">
                                    <div className="copyright-submit-callout">
                                        <div className="copyright-submit-copy">
                                            <strong>Download the form, fill it out, and submit it back.</strong>
                                            <p>
                                                Authors should complete the copyright form after acceptance and upload the
                                                signed file as part of the final submission workflow.
                                            </p>
                                        </div>
                                        <div className="copyright-actions">
                                            <div className="copyright-download-wrap">
                                                <span className="copyright-download-label">Required form</span>
                                                <a
                                                    className="copyright-download"
                                                    href="/files/researchxplore-copyright-form-dummy.pdf"
                                                    download
                                                >
                                                    Download Copyright Form
                                                </a>
                                                <span className="copyright-download-pointer" aria-hidden="true"></span>
                                            </div>
                                            <a className="copyright-secondary" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
                                                View CC BY 4.0 License
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="copyright-aside-card">
                                    <h3>Prototype note</h3>
                                    <p>
                                        The download above is a dummy placeholder file for now so the page works
                                        end-to-end. We can swap in the final legal form later without changing the page design.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </section>

                    <section className="copyright-section">
                        <div className="copyright-section-heading">
                            <span className="copyright-section-label">The CC BY 4.0 License</span>
                            <h2>Open access, but make it clear</h2>
                            <p>
                                All ResearchXplore content is published under the Creative Commons Attribution 4.0 International License.
                            </p>
                        </div>

                        <div className="copyright-license-grid">
                            {rightsCards.map((card) => (
                                <article key={card.title} className="copyright-license-card">
                                    <h3>{card.title}</h3>
                                    <p>{card.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="copyright-section">
                        <div className="copyright-section-heading">
                            <span className="copyright-section-label">Copyright Retention</span>
                            <h2>No rights grab. Just a publishing license.</h2>
                            <p>
                                Unlike traditional journals that take ownership of the work, ResearchXplore lets authors retain full copyright.
                            </p>
                        </div>

                        <div className="copyright-policy-grid">
                            <article className="copyright-policy-card">
                                <h3>What authors keep</h3>
                                <p>
                                    You remain the copyright holder of your article. ResearchXplore receives a non-exclusive
                                    license to publish the work and identify itself as the original publisher.
                                </p>
                            </article>
                            <article className="copyright-policy-card">
                                <h3>What authors must clear</h3>
                                <p>
                                    If the manuscript includes third-party figures, tables, or extended quotations, written
                                    permission from the copyright holder must be obtained before submission. Permission evidence
                                    should be uploaded as a supplementary file, and any related fees are the author&apos;s responsibility.
                                </p>
                            </article>
                        </div>
                    </section>

                    <section className="copyright-section">
                        <div className="copyright-section-heading">
                            <span className="copyright-section-label">Self-Archiving</span>
                            <h2>Post it where your people actually find it</h2>
                            <p>
                                Green Open Access self-archiving is encouraged across institutional repositories, personal sites, and other scholarly profiles.
                            </p>
                        </div>

                        <div className="copyright-stage-stack">
                            {archiveStages.map((stage) => (
                                <article key={stage.label} className="copyright-stage-card">
                                    <div className="copyright-stage-head">
                                        <h3>{stage.label}</h3>
                                        <span>{stage.note}</span>
                                    </div>
                                    <p>{stage.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <div className="copyright-footer-note">
                        ResearchXplore is committed to open circulation of research with attribution intact:
                        free to read, simple to share, and still clearly connected to the original authors.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CopyrightPage;
