import React, { useEffect } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const structureSections = [
    {
        title: 'Title Page',
        note: 'Separate file',
        body: 'Include the full title, author names, affiliations, ORCID IDs, and the corresponding author\'s contact details.'
    },
    {
        title: 'Abstract',
        note: '250 words',
        body: 'Write a structured summary covering Background, Methods, Results, and Conclusions.'
    },
    {
        title: 'Keywords',
        note: '5 to 8 terms',
        body: 'Use specific indexing terms that make the paper easier to discover.'
    },
    {
        title: 'Introduction',
        note: 'Set the problem',
        body: 'Define the research problem and clearly show the gap in current knowledge.'
    },
    {
        title: 'Literature Review',
        note: 'Critical synthesis',
        body: 'Go beyond listing studies. Show how the field stands and where your work enters.'
    },
    {
        title: 'Methodology',
        note: 'Replicable detail',
        body: 'Provide enough precision for another researcher to understand or reproduce the study.'
    },
    {
        title: 'Results',
        note: 'Evidence first',
        body: 'Present findings clearly with well-placed figures, tables, and supporting data.'
    },
    {
        title: 'Discussion',
        note: 'Interpretation',
        body: 'Explain what the results mean, how they relate to prior work, and why they matter.'
    },
    {
        title: 'Conclusion',
        note: 'Close strongly',
        body: 'Summarize the contribution and identify realistic directions for future research.'
    }
];

const technicalRequirements = [
    {
        label: 'File Format',
        value: '.DOCX or .TEX only',
        body: 'Submit manuscripts as Microsoft Word or LaTeX source files. Non-compliant file types are returned without review.'
    },
    {
        label: 'Visuals',
        value: '300 DPI photos, 600 DPI charts',
        body: 'Figures must be high-resolution. Tables must remain editable and should never be uploaded as images.'
    },
    {
        label: 'Language',
        value: 'British or American English',
        body: 'Either style is accepted, but usage must remain consistent throughout the manuscript. Professional editing is recommended for non-native speakers.'
    },
    {
        label: 'References',
        value: 'APA 7th Edition',
        body: 'Every reference must include a live DOI link, and in-text citations should follow the format (Author, Year).'
    }
];

const checklistItems = [
    'The main manuscript is fully anonymized, with no author names or self-identifying phrasing.',
    'A cover letter is prepared explaining the novelty and value of the work.',
    'All figures and tables are cited in the main text.',
    'A funding statement is included, acknowledging grants or financial support.'
];

const guideStyles = `
.submission-guide-page {
    --guide-navy: #00417c;
    --guide-teal: #00c5cc;
    --guide-orange: #ffac00;
    --guide-red: #ff4b1f;
    --guide-ink: #132740;
    --guide-muted: #607183;
    --guide-surface: rgba(255, 255, 255, 0.95);
    --guide-surface-soft: rgba(246, 251, 253, 0.98);
    --guide-line: rgba(0, 65, 124, 0.08);
    min-height: 100vh;
    background:
        radial-gradient(circle at 10% 8%, rgba(0, 197, 204, 0.08), transparent 18%),
        radial-gradient(circle at 88% 12%, rgba(255, 172, 0, 0.10), transparent 16%),
        linear-gradient(180deg, #fbfeff 0%, #f1f8fb 100%);
    color: var(--guide-ink);
}

.submission-guide-main {
    padding: calc(var(--header-height) + 1.35rem) 1.25rem 4rem;
}

.submission-guide-shell {
    width: min(1180px, 100%);
    margin: 0 auto;
    display: grid;
    gap: 1.15rem;
}

.submission-guide-hero,
.submission-guide-section,
.submission-guide-footer-note {
    position: relative;
    overflow: hidden;
    border-radius: 30px;
    border: 1px solid var(--guide-line);
    background: var(--guide-surface);
    box-shadow: 0 24px 48px rgba(0, 65, 124, 0.05);
}

.submission-guide-hero {
    padding: 1.5rem;
}

.submission-guide-hero::before,
.submission-guide-section::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.submission-guide-hero::before {
    background:
        radial-gradient(circle at top left, rgba(0, 197, 204, 0.12), transparent 24%),
        radial-gradient(circle at right center, rgba(255, 172, 0, 0.10), transparent 22%);
}

.submission-guide-hero-grid,
.submission-guide-structure-grid,
.submission-guide-tech-grid,
.submission-guide-bottom-grid {
    position: relative;
    z-index: 1;
}

.submission-guide-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.48fr);
    gap: 1rem;
    align-items: start;
}

.submission-guide-kicker,
.submission-guide-label,
.submission-guide-chip {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 0.42rem 0.82rem;
    border-radius: 999px;
    border: 1px solid rgba(0, 65, 124, 0.08);
    background: rgba(255, 255, 255, 0.9);
    color: var(--guide-navy);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.submission-guide-copy {
    display: grid;
    gap: 0.95rem;
}

.submission-guide-title {
    margin: 0;
    max-width: 11ch;
    font-size: clamp(2.8rem, 6vw, 5.2rem);
    line-height: 0.92;
    letter-spacing: -0.08em;
    color: var(--guide-ink);
}

.submission-guide-title span {
    color: var(--guide-navy);
}

.submission-guide-lead {
    margin: 0;
    max-width: 64ch;
    color: var(--guide-muted);
    font-size: 1rem;
    line-height: 1.8;
}

.submission-guide-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
}

.submission-guide-chip:nth-child(2) {
    color: #007f87;
    border-color: rgba(0, 197, 204, 0.18);
}

.submission-guide-chip:nth-child(3) {
    color: #9c6100;
    border-color: rgba(255, 172, 0, 0.18);
}

.submission-guide-hero-aside {
    display: grid;
    gap: 0.85rem;
}

.submission-guide-scoreboard,
.submission-guide-warning {
    padding: 1rem;
    border-radius: 24px;
    border: 1px solid var(--guide-line);
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(246, 251, 253, 0.98));
}

.submission-guide-scoreboard {
    display: grid;
    gap: 0.8rem;
}

.submission-guide-scoreboard strong {
    color: var(--guide-ink);
    font-size: 1rem;
    letter-spacing: -0.02em;
}

.submission-guide-meter {
    display: grid;
    gap: 0.65rem;
}

.submission-guide-meter-band {
    position: relative;
    height: 14px;
    border-radius: 999px;
    background:
        linear-gradient(90deg, var(--guide-teal) 0 34%, var(--guide-navy) 34% 68%, var(--guide-orange) 68% 100%);
    overflow: hidden;
}

.submission-guide-meter-band::after {
    content: '';
    position: absolute;
    right: 14%;
    top: 50%;
    width: 18px;
    height: 18px;
    border-radius: 999px;
    background: #ffffff;
    border: 3px solid var(--guide-red);
    transform: translateY(-50%);
    box-shadow: 0 8px 18px rgba(255, 75, 31, 0.18);
}

.submission-guide-meter span,
.submission-guide-warning p {
    color: var(--guide-muted);
    font-size: 0.92rem;
    line-height: 1.65;
}

.submission-guide-warning {
    display: grid;
    gap: 0.45rem;
    background:
        radial-gradient(circle at top right, rgba(255, 75, 31, 0.10), transparent 28%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(251, 247, 245, 0.98));
}

.submission-guide-warning strong {
    color: #8e2e17;
    font-size: 0.96rem;
}

.submission-guide-section {
    padding: 1.35rem;
}

.submission-guide-section::before {
    background: linear-gradient(180deg, rgba(0, 197, 204, 0.03), transparent 28%);
}

.submission-guide-heading {
    display: grid;
    gap: 0.72rem;
    margin-bottom: 1rem;
}

.submission-guide-heading h2,
.submission-guide-structure-card h3,
.submission-guide-tech-card h3,
.submission-guide-checklist-card h3,
.submission-guide-format-card h3 {
    margin: 0;
    color: var(--guide-ink);
    letter-spacing: -0.03em;
}

.submission-guide-heading h2 {
    font-size: clamp(1.75rem, 3vw, 2.4rem);
}

.submission-guide-heading p,
.submission-guide-structure-card p,
.submission-guide-tech-card p,
.submission-guide-checklist-item,
.submission-guide-format-card p,
.submission-guide-footer-note {
    margin: 0;
    color: var(--guide-muted);
    font-size: 0.95rem;
    line-height: 1.72;
}

.submission-guide-structure-grid,
.submission-guide-tech-grid,
.submission-guide-bottom-grid {
    display: grid;
    gap: 0.95rem;
}

.submission-guide-structure-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.submission-guide-tech-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.submission-guide-bottom-grid {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
}

.submission-guide-structure-card,
.submission-guide-tech-card,
.submission-guide-checklist-card,
.submission-guide-format-card {
    position: relative;
    padding: 1rem;
    border-radius: 24px;
    background: var(--guide-surface-soft);
    border: 1px solid rgba(0, 65, 124, 0.08);
}

.submission-guide-structure-card {
    display: grid;
    gap: 0.65rem;
    min-height: 100%;
}

.submission-guide-stage {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    padding: 0.38rem 0.62rem;
    border-radius: 14px;
    background: linear-gradient(135deg, rgba(0, 65, 124, 0.10), rgba(0, 197, 204, 0.14));
    color: var(--guide-navy);
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.submission-guide-tech-card {
    display: grid;
    gap: 0.5rem;
}

.submission-guide-tech-card strong {
    color: var(--guide-navy);
    font-size: 0.88rem;
    letter-spacing: 0.02em;
    text-transform: uppercase;
}

.submission-guide-checklist-card,
.submission-guide-format-card {
    display: grid;
    gap: 0.85rem;
}

.submission-guide-checklist {
    display: grid;
    gap: 0.75rem;
}

.submission-guide-checklist-item {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 0.72rem;
    align-items: start;
}

.submission-guide-check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    aspect-ratio: 1;
    border-radius: 10px;
    border: 1px solid rgba(0, 65, 124, 0.14);
    background: #ffffff;
    color: var(--guide-navy);
    font-size: 0.95rem;
    font-weight: 800;
}

.submission-guide-format-card {
    background:
        radial-gradient(circle at top right, rgba(255, 172, 0, 0.10), transparent 26%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 252, 254, 0.98));
}

.submission-guide-format-points {
    display: grid;
    gap: 0.7rem;
}

.submission-guide-format-points div {
    padding: 0.85rem 0.9rem;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.86);
    border: 1px solid rgba(0, 65, 124, 0.07);
}

.submission-guide-format-points strong {
    color: var(--guide-ink);
    display: block;
    margin-bottom: 0.25rem;
}

.submission-guide-footer-note {
    padding: 1rem 1.1rem;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(244, 251, 252, 0.98));
}

@media (max-width: 1040px) {
    .submission-guide-hero-grid,
    .submission-guide-structure-grid,
    .submission-guide-tech-grid,
    .submission-guide-bottom-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .submission-guide-main {
        padding: calc(var(--header-height) + 0.9rem) 0.8rem 2.5rem;
    }

    .submission-guide-hero,
    .submission-guide-section,
    .submission-guide-footer-note {
        border-radius: 22px;
    }

    .submission-guide-hero,
    .submission-guide-section {
        padding: 1rem;
    }

    .submission-guide-title {
        font-size: clamp(2.05rem, 10vw, 3.45rem);
    }

    .submission-guide-lead,
    .submission-guide-heading p,
    .submission-guide-structure-card p,
    .submission-guide-tech-card p,
    .submission-guide-checklist-item,
    .submission-guide-format-card p,
    .submission-guide-footer-note {
        font-size: 0.89rem;
        line-height: 1.66;
    }
}
`;

const SubmissionGuidelinesPage = () => {
    useHashScroll({
        section: {
            hero: 'submission-guidelines-hero'
        }
    });

    useEffect(() => {
        document.title = 'The Definitive Submission & Formatting Guide | ResearchXplore';
    }, []);

    return (
        <div className="submission-guide-page">
            <style>{guideStyles}</style>
            <Header />
            <main className="submission-guide-main">
                <div className="submission-guide-shell">
                    <section className="submission-guide-hero" id="submission-guidelines-hero">
                        <div className="submission-guide-hero-grid">
                            <div className="submission-guide-copy">
                                <span className="submission-guide-kicker">Submission Desk</span>
                                <h1 className="submission-guide-title">
                                    The definitive submission <span>& formatting guide.</span>
                                </h1>
                                <p className="submission-guide-lead">
                                    A manuscript&apos;s presentation reflects the quality of the research. ResearchXplore
                                    expects clean structure, precise formatting, and submission-ready files from the start.
                                    Non-compliant files will be returned without review.
                                </p>
                                <div className="submission-guide-chip-row">
                                    <span className="submission-guide-chip">Formatting matters</span>
                                    <span className="submission-guide-chip">Submission-ready visuals</span>
                                    <span className="submission-guide-chip">Blind review safe</span>
                                </div>
                            </div>

                            <aside className="submission-guide-hero-aside">
                                <div className="submission-guide-scoreboard">
                                    <strong>Submission readiness meter</strong>
                                    <div className="submission-guide-meter">
                                        <div className="submission-guide-meter-band"></div>
                                        <span>Strong papers still get returned when formatting, anonymization, or file preparation is incomplete.</span>
                                    </div>
                                </div>

                                <div className="submission-guide-warning">
                                    <strong>Desk return trigger</strong>
                                    <p>
                                        Missing structure, wrong file types, low-quality visuals, and incomplete submission documents slow review before it begins.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </section>

                    <section className="submission-guide-section">
                        <div className="submission-guide-heading">
                            <span className="submission-guide-label">Manuscript Structure</span>
                            <h2>Build the paper in the order editors expect to see it</h2>
                            <p>
                                A strong submission reads like a clear research system: front matter first, argument next,
                                then evidence, interpretation, and a sharp close.
                            </p>
                        </div>

                        <div className="submission-guide-structure-grid">
                            {structureSections.map((section) => (
                                <article key={section.title} className="submission-guide-structure-card">
                                    <span className="submission-guide-stage">{section.note}</span>
                                    <h3>{section.title}</h3>
                                    <p>{section.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="submission-guide-section">
                        <div className="submission-guide-heading">
                            <span className="submission-guide-label">Technical Requirements</span>
                            <h2>Make the file easy to review, cite, and publish</h2>
                            <p>
                                These are not cosmetic rules. They affect readability, production quality, discoverability,
                                and the speed of editorial handling.
                            </p>
                        </div>

                        <div className="submission-guide-tech-grid">
                            {technicalRequirements.map((item) => (
                                <article key={item.label} className="submission-guide-tech-card">
                                    <strong>{item.label}</strong>
                                    <h3>{item.value}</h3>
                                    <p>{item.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="submission-guide-section">
                        <div className="submission-guide-heading">
                            <span className="submission-guide-label">Final Pass</span>
                            <h2>Check the file like an editor would</h2>
                            <p>
                                Before uploading to the ResearchXplore portal, make sure the package is complete,
                                anonymized, and internally consistent.
                            </p>
                        </div>

                        <div className="submission-guide-bottom-grid">
                            <article className="submission-guide-checklist-card">
                                <h3>Submission checklist</h3>
                                <div className="submission-guide-checklist">
                                    {checklistItems.map((item) => (
                                        <div key={item} className="submission-guide-checklist-item">
                                            <span className="submission-guide-check">+</span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </article>

                            <article className="submission-guide-format-card">
                                <h3>Formatting cues that help immediately</h3>
                                <div className="submission-guide-format-points">
                                    <div>
                                        <strong>Abstract discipline</strong>
                                        <p>Keep it structured and within 250 words so the paper opens with clarity and confidence.</p>
                                    </div>
                                    <div>
                                        <strong>Visual discipline</strong>
                                        <p>Use high-resolution figures and editable tables so the evidence survives review and production.</p>
                                    </div>
                                    <div>
                                        <strong>Citation discipline</strong>
                                        <p>Apply APA 7 consistently and make every DOI live so the reference list is publication-ready.</p>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </section>

                    <div className="submission-guide-footer-note">
                        A polished manuscript does more than look professional. It tells editors that the research, the reporting,
                        and the submission workflow have all been handled with care.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SubmissionGuidelinesPage;
