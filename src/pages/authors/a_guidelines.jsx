import React, { useEffect, useState } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';
import { withHeroSection } from '../../utils/routes';

const pageStyles = `
.author-guidelines-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at top left, rgba(0, 197, 204, 0.07), transparent 24%),
        radial-gradient(circle at top right, rgba(0, 65, 124, 0.06), transparent 26%),
        linear-gradient(180deg, #f8fbfc 0%, #ffffff 58%);
    color: var(--text-primary);
}

.author-guidelines-main {
    padding: calc(var(--header-height) + 2.25rem) 1.5rem 4.5rem;
}

.author-guidelines-shell {
    width: min(1120px, 100%);
    margin: 0 auto;
    display: grid;
    gap: 2rem;
}

.author-guidelines-hero {
    position: relative;
    overflow: hidden;
    width: 100vw;
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    padding: 3.25rem 1.5rem 3rem;
    background:
        radial-gradient(circle at 12% 22%, rgba(0, 197, 204, 0.18), transparent 20%),
        radial-gradient(circle at 88% 18%, rgba(255, 172, 0, 0.14), transparent 16%),
        linear-gradient(135deg, rgba(0, 65, 124, 0.98), rgba(0, 104, 143, 0.94) 58%, rgba(0, 197, 204, 0.86));
    color: #ffffff;
    isolation: isolate;
}

.author-guidelines-hero::before {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 1px;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0));
}

.author-guidelines-hero::after {
    content: '';
    position: absolute;
    right: 9%;
    top: 1.5rem;
    width: 240px;
    height: 240px;
    border-radius: 999px;
    background:
        radial-gradient(circle, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0));
    filter: blur(6px);
    pointer-events: none;
    animation: heroGlowDrift 10s ease-in-out infinite;
}

.author-guidelines-hero::selection,
.author-guidelines-hero *::selection {
    background: rgba(255, 255, 255, 0.22);
}

.author-guidelines-hero-orb {
    position: absolute;
    border-radius: 999px;
    pointer-events: none;
    filter: blur(2px);
    opacity: 0.8;
    z-index: 0;
}

.author-guidelines-hero-orb.one {
    left: 6%;
    top: 18%;
    width: 140px;
    height: 140px;
    background: radial-gradient(circle, rgba(0, 197, 204, 0.35), rgba(0, 197, 204, 0));
    animation: heroOrbFloatOne 12s ease-in-out infinite;
}

.author-guidelines-hero-orb.two {
    right: 24%;
    bottom: 12%;
    width: 110px;
    height: 110px;
    background: radial-gradient(circle, rgba(255, 172, 0, 0.24), rgba(255, 172, 0, 0));
    animation: heroOrbFloatTwo 14s ease-in-out infinite;
}

.author-guidelines-hero-inner {
    width: min(1120px, 100%);
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) 280px;
    gap: 2rem;
    align-items: end;
    position: relative;
    z-index: 1;
}

.author-guidelines-hero-copy {
    position: relative;
    z-index: 1;
    animation: heroCopyReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.author-guidelines-hero-aside {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 0.8rem;
    justify-items: stretch;
    animation: heroAsideReveal 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: 0.12s;
}

.author-guidelines-stat {
    padding: 1rem 1rem 1.05rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(12px);
    transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
    animation: heroCardFloat 6s ease-in-out infinite;
}

.author-guidelines-stat:nth-child(2) {
    animation-delay: 0.8s;
}

.author-guidelines-stat:nth-child(3) {
    animation-delay: 1.6s;
}

.author-guidelines-stat:hover {
    transform: translateY(-4px);
    background: rgba(255, 255, 255, 0.16);
    border-color: rgba(255, 255, 255, 0.24);
}

.author-guidelines-stat strong {
    display: block;
    margin-bottom: 0.3rem;
    font-size: 1.55rem;
    line-height: 1;
    color: #ffffff;
}

.author-guidelines-stat span {
    color: rgba(255, 255, 255, 0.82);
    line-height: 1.6;
    font-size: 0.92rem;
}

.author-guidelines-kicker {
    margin: 0 0 0.8rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.38rem 0.78rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.author-guidelines-title {
    margin: 0;
    max-width: 10ch;
    font-size: clamp(2.9rem, 6vw, 5.25rem);
    line-height: 0.92;
    letter-spacing: -0.045em;
    color: #ffffff;
}

.author-guidelines-intro {
    margin: 1.15rem 0 0;
    max-width: 62ch;
    font-size: 1rem;
    line-height: 1.85;
    color: rgba(255, 255, 255, 0.82);
}

.author-guidelines-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
    margin-top: 1.4rem;
}

.author-guidelines-meta span {
    display: inline-flex;
    align-items: center;
    padding: 0.55rem 0.85rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.12);
    color: rgba(255, 255, 255, 0.88);
    font-size: 0.9rem;
    font-weight: 600;
    animation: heroMetaRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.author-guidelines-meta span:nth-child(1) {
    animation-delay: 0.18s;
}

.author-guidelines-meta span:nth-child(2) {
    animation-delay: 0.28s;
}

.author-guidelines-meta span:nth-child(3) {
    animation-delay: 0.38s;
}

.author-guidelines-grid {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 2rem;
    align-items: start;
}

.author-guidelines-sidebar,
.author-guidelines-panel {
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
}

.author-guidelines-sidebar {
    position: sticky;
    top: calc(var(--header-height) + 1rem);
    padding: 0.25rem 0;
}

.author-guidelines-sidebar h2,
.author-guidelines-panel h2 {
    margin: 0;
    color: var(--secondary-color);
}

.author-guidelines-nav {
    display: grid;
    gap: 0.3rem;
    margin-top: 1rem;
}

.author-guidelines-nav button {
    display: block;
    width: 100%;
    padding: 0.7rem 0;
    border-radius: 0;
    border-bottom: 1px solid rgba(0, 65, 124, 0.08);
    background: transparent;
    color: #44627b;
    text-decoration: none;
    font-weight: 600;
    text-align: left;
    transition: color 0.2s ease, padding-left 0.2s ease;
}

.author-guidelines-nav button:hover {
    padding-left: 0.35rem;
    color: var(--secondary-color);
}

.author-guidelines-nav button.is-active {
    padding-left: 0.35rem;
    color: var(--secondary-color);
    border-bottom-color: rgba(0, 197, 204, 0.35);
}

.author-guidelines-tip {
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 65, 124, 0.1);
    color: #5a7186;
    line-height: 1.75;
    font-size: 0.95rem;
}

.author-guidelines-panel {
    padding: 0;
    display: grid;
    gap: 0;
}

.guideline-section {
    padding: 0 0 2rem;
    margin-bottom: 2rem;
    border-radius: 0;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(0, 65, 124, 0.08);
    scroll-margin-top: calc(var(--header-height) + 28px);
}

.guideline-section h3 {
    margin: 0 0 0.9rem;
    color: var(--secondary-color);
    font-size: 1.42rem;
    letter-spacing: -0.02em;
}

.guideline-section p {
    margin: 0.55rem 0;
    color: #55687b;
    line-height: 1.8;
}

.guideline-list {
    margin: 1rem 0 0;
    padding-left: 1.15rem;
    color: #55687b;
}

.guideline-list li {
    margin: 0.6rem 0;
    line-height: 1.7;
}

.guideline-highlight-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem;
    margin-top: 1rem;
}

.guideline-card {
    padding: 1rem 1.05rem;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(0, 65, 124, 0.08);
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
}

.guideline-card:hover {
    transform: translateY(-4px);
    border-color: rgba(0, 197, 204, 0.28);
    background: #ffffff;
    box-shadow: 0 16px 32px rgba(0, 65, 124, 0.08);
}

.guideline-card strong {
    display: block;
    margin-bottom: 0.4rem;
    color: var(--secondary-color);
}

.submission-checklist {
    display: grid;
    gap: 0.7rem;
    margin-top: 1rem;
}

.submission-checklist div {
    padding: 0.95rem 1rem;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(0, 65, 124, 0.08);
    color: #4f6578;
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
}

.submission-checklist div:hover {
    transform: translateY(-3px);
    border-color: rgba(0, 197, 204, 0.26);
    background: #ffffff;
    box-shadow: 0 14px 28px rgba(0, 65, 124, 0.07);
}

@keyframes heroCopyReveal {
    from {
        opacity: 0;
        transform: translateY(26px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes heroAsideReveal {
    from {
        opacity: 0;
        transform: translateY(22px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes heroMetaRise {
    from {
        opacity: 0;
        transform: translateY(12px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes heroGlowDrift {
    0%,
    100% {
        transform: translate3d(0, 0, 0) scale(1);
        opacity: 0.8;
    }

    50% {
        transform: translate3d(-10px, 8px, 0) scale(1.08);
        opacity: 1;
    }
}

@keyframes heroOrbFloatOne {
    0%,
    100% {
        transform: translate3d(0, 0, 0) scale(1);
    }

    50% {
        transform: translate3d(18px, -12px, 0) scale(1.08);
    }
}

@keyframes heroOrbFloatTwo {
    0%,
    100% {
        transform: translate3d(0, 0, 0) scale(1);
    }

    50% {
        transform: translate3d(-14px, 10px, 0) scale(1.05);
    }
}

@keyframes heroCardFloat {
    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-6px);
    }
}

@media (max-width: 920px) {
    .author-guidelines-main {
        padding: calc(var(--header-height) + 1.75rem) 1rem 3.5rem;
    }

    .author-guidelines-hero {
        padding: 2.4rem 1rem 2.2rem;
    }

    .author-guidelines-hero-inner {
        grid-template-columns: 1fr;
    }

    .author-guidelines-grid {
        grid-template-columns: 1fr;
    }

    .author-guidelines-sidebar {
        position: static;
        order: 2;
    }

    .guideline-highlight-grid {
        grid-template-columns: 1fr;
    }

    .author-guidelines-title {
        max-width: 12ch;
    }
}
`;

const navItems = [
    { id: 'manuscript-kit', label: 'Manuscript Kit' },
    { id: 'ethics-integrity', label: 'Ethics & Integrity' },
    { id: 'format-language', label: 'Format & Language' },
    { id: 'visual-assets', label: 'Figures, Tables & Media' },
    { id: 'references-citations', label: 'References & Citations' },
    { id: 'submission-checklist', label: 'Submission Checklist' },
    { id: 'after-acceptance', label: 'After Acceptance' },
];

const AuthorGuidelinesPage = () => {
    const [activeSection, setActiveSection] = useState(navItems[0].id);

    useHashScroll({
        section: {
            hero: 'author-guidelines-hero'
        }
    });

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.innerHeight * 0.18 + 96;
            const currentSection = [...navItems].reverse().find((item) => {
                const element = document.getElementById(item.id);
                if (!element) {
                    return false;
                }

                return element.getBoundingClientRect().top <= offset;
            });

            if (currentSection) {
                setActiveSection(currentSection.id);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleScrollToSection = (sectionId) => {
        const target = document.getElementById(sectionId);
        if (!target) {
            return;
        }

        setActiveSection(sectionId);
        const headerOffset = 28;
        const targetTop = target.getBoundingClientRect().top + window.scrollY;
        const nextTop = Math.max(0, targetTop - (72 + headerOffset));

        window.scrollTo({ top: nextTop, behavior: 'smooth' });
    };

    return (
        <div className="author-guidelines-page">
            <style>{pageStyles}</style>
            <Header />
            <main className="author-guidelines-main">
                <div className="author-guidelines-shell">
                    <section className="author-guidelines-hero" id="author-guidelines-hero">
                        <span className="author-guidelines-hero-orb one" />
                        <span className="author-guidelines-hero-orb two" />
                        <div className="author-guidelines-hero-inner">
                            <div className="author-guidelines-hero-copy">
                                <p className="author-guidelines-kicker">ResearchXplore Author Desk</p>
                                <h1 className="author-guidelines-title">Write clean. Submit blind. Publish with confidence.</h1>
                                <p className="author-guidelines-intro">
                                    ResearchXplore uses a cleaner, author-first submission flow. These guidelines are built to
                                    help authors prepare manuscripts with less ambiguity: what to upload, what to leave out for
                                    blind review, how to format sources, and what happens once a paper moves toward publication.
                                </p>
                                <div className="author-guidelines-meta">
                                    <span>Double-blind ready</span>
                                    <span>Harvard citation style</span>
                                    <span>Blue-teal brand palette</span>
                                </div>
                            </div>

                            <div className="author-guidelines-hero-aside">
                                <div className="author-guidelines-stat">
                                    <strong>01</strong>
                                    <span>Prepare an anonymous manuscript file for review.</span>
                                </div>
                                <div className="author-guidelines-stat">
                                    <strong>02</strong>
                                    <span>Keep references, figures, and metadata production-ready.</span>
                                </div>
                                <div className="author-guidelines-stat">
                                    <strong>03</strong>
                                    <span>Move into editorial screening with less back-and-forth.</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="author-guidelines-grid">
                        <aside className="author-guidelines-sidebar">
                            <h2>On This Page</h2>
                            <div className="author-guidelines-nav">
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        className={activeSection === item.id ? 'is-active' : ''}
                                        onClick={() => handleScrollToSection(item.id)}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                            <div className="author-guidelines-tip">
                                Prepare the manuscript file without author names, affiliations, acknowledgements, or
                                identifying metadata. Author details are collected separately after editorial screening.
                            </div>
                        </aside>

                        <section className="author-guidelines-panel">
                            <section className="guideline-section" id="manuscript-kit">
                                <h3>Manuscript Kit</h3>
                                <p>
                                    Prepare your paper using the ResearchXplore manuscript template for research papers
                                    or review papers in `.doc` or `.docx` format. The uploaded manuscript enters a
                                    double-blind review workflow, so the file must not reveal any author identity.
                                </p>
                                <div className="guideline-highlight-grid">
                                    <div className="guideline-card">
                                        <strong>What to upload</strong>
                                        A complete manuscript with title, abstract, keywords, main text, references,
                                        tables, captions, and supplementary notes where needed.
                                    </div>
                                    <div className="guideline-card">
                                        <strong>What to exclude</strong>
                                        Author names, affiliations, emails, acknowledgements, grant identifiers, and
                                        self-identifying notes inside the blind-review file.
                                    </div>
                                </div>
                            </section>

                            <section className="guideline-section" id="ethics-integrity">
                                <h3>Ethics & Integrity</h3>
                                <p>
                                    By submitting to ResearchXplore, authors confirm that the work is original, has not
                                    been submitted deceptively elsewhere, and reflects accurate authorship and conflict
                                    disclosures. Similarity checks may be carried out through standard originality
                                    screening services before peer review or before final publication.
                                </p>
                                <p>
                                    Conference proceedings, working papers, and prior public versions should be disclosed
                                    clearly when relevant. If a manuscript is accepted and the author list later needs to
                                    change, the corresponding author must provide a reason for the update and written
                                    consent from all affected co-authors.
                                </p>
                                <div className="guideline-highlight-grid">
                                    <div className="guideline-card">
                                        <strong>Funding disclosure</strong>
                                        Identify who supported the research and briefly explain whether sponsors had any
                                        role in study design, analysis, writing, or the decision to submit.
                                    </div>
                                    <div className="guideline-card">
                                        <strong>Copyright and reuse</strong>
                                        If accepted, authors may be asked to complete a <a href={withHeroSection('#/copyright-and-licensing')}>publication or copyright form</a> and
                                        secure permission for any protected third-party material.
                                    </div>
                                </div>
                            </section>

                            <section className="guideline-section" id="format-language">
                                <h3>Format & Language</h3>
                                <p>
                                    Manuscripts should be written in clear academic English and structured so reviewers
                                    can assess the argument, evidence, and contribution without decoding the prose.
                                    Papers with unclear language, inconsistent notation, or incomplete metadata may be
                                    returned for correction before review.
                                </p>
                                <ul className="guideline-list">
                                    <li>Spell out abbreviations and acronyms at first mention.</li>
                                    <li>Prefer SI units, and provide SI equivalents where non-SI units are necessary.</li>
                                    <li>Use decimal points rather than commas in numerical values.</li>
                                    <li>Set variables in italics and keep equations dimensionally consistent.</li>
                                    <li>List acknowledgements and grant details only in non-anonymous production files.</li>
                                </ul>
                            </section>

                            <section className="guideline-section" id="visual-assets">
                                <h3>Figures, Tables & Media</h3>
                                <p>
                                    ResearchXplore encourages visual clarity. Figures should appear near their first
                                    citation in the manuscript and also be retained in editable or original asset formats
                                    when possible. Graphical abstracts can strengthen discoverability and may be required
                                    for select collections or featured issues.
                                </p>
                                <ul className="guideline-list">
                                    <li>Embed figures in the manuscript and keep separate originals ready for production.</li>
                                    <li>Use high-resolution artwork, ideally at 300 dpi or above.</li>
                                    <li>Write captions in the document, not inside the artwork itself.</li>
                                    <li>Use scale bars instead of magnification labels when size matters.</li>
                                    <li>Submit tables as editable text, not screenshots or pasted images.</li>
                                    <li>Avoid redundant data across text, figures, and tables.</li>
                                </ul>
                            </section>

                            <section className="guideline-section" id="references-citations">
                                <h3>References & Citations</h3>
                                <p>
                                    ResearchXplore follows a Harvard-style author-date citation approach. Every in-text
                                    citation must match a reference entry, and every listed reference should be cited in
                                    the manuscript. Add DOIs whenever available and verify URLs for online sources.
                                </p>
                                <div className="guideline-highlight-grid">
                                    <div className="guideline-card">
                                        <strong>In-text examples</strong>
                                        Use forms like `Jones (2002)`, `(Jones, 2002)`, or `Hwang et al. (2016)` for
                                        works with more than two authors.
                                    </div>
                                    <div className="guideline-card">
                                        <strong>Reference list</strong>
                                        Arrange entries alphabetically by author surname and include full publication
                                        details so readers can reliably locate the cited work.
                                    </div>
                                </div>
                                <p>
                                    References in other languages should include an English translation of the title.
                                    Online sources should include the full URL and the access date. If a paper is accepted
                                    but not yet published, use `in press` in place of the publication year where appropriate.
                                </p>
                            </section>

                            <section className="guideline-section" id="submission-checklist">
                                <h3>Submission Checklist</h3>
                                <p>
                                    Before you upload, do one final pass for completeness. A strong submission reduces
                                    editorial back-and-forth and gets to review faster.
                                </p>
                                <div className="submission-checklist">
                                    <div>Corresponding author contact details are complete in the submission form.</div>
                                    <div>The blind-review manuscript contains no author-identifying information.</div>
                                    <div>Keywords, captions, tables, references, and supplementary notes are present.</div>
                                    <div>The file has been spell-checked, grammar-checked, and format-checked.</div>
                                    <div>All cited works appear in the reference list, and permissions are secured where required.</div>
                                </div>
                            </section>

                            <section className="guideline-section" id="after-acceptance">
                                <h3>After Acceptance</h3>
                                <p>
                                    Once a paper is accepted, ResearchXplore will move it into proofing and publication
                                    preparation. The corresponding author receives proofs by email and should return any
                                    corrections promptly. Only typesetting or production corrections should be made at
                                    this stage unless the editorial team requests otherwise.
                                </p>
                                <p>
                                    Published articles may receive a DOI for stable citation and discovery. If open-access
                                    processing charges or publication agreements apply to your track, those details will
                                    be shared clearly before final publication.
                                </p>
                                <p>
                                    For submission or production questions, authors can contact the ResearchXplore
                                    editorial support team through the platform contact channel.
                                </p>
                            </section>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AuthorGuidelinesPage;
