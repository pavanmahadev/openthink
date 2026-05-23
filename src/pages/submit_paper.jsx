import React, { useEffect, useState } from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import crossrefLogo from '../assets/logos/crossref-logo-landscape-200.png';
import doajLogo from '../assets/logos/DOAJ_logo-colour.svg';
import scholarLogo from '../assets/logos/scholar_logo_64dp.png';
import semanticScholarLogo from '../assets/logos/semantic-scholar.png';
import researchGateLogo from '../assets/logos/research-gate.png';
import { useHashScroll } from '../utils/hashScroll';
import { withHeroSection } from '../utils/routes';

const usefulLinks = [
    { label: 'Submission Guide', href: withHeroSection('#/submission-guidelines') },
    { label: 'Editorial Flow', href: withHeroSection('#/how-works') },
    { label: 'Review Standards', href: '#' },
    { label: 'Publication Support', href: '#' },
    { label: 'Copyright & Consent', href: withHeroSection('#/copyright-and-licensing') },
    { label: 'Upload Checklist', href: '#' },
    { label: 'Track Submission Status', href: '#' }
];

const submitPaperStyles = `
.submit-paper-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at top left, rgba(23, 184, 197, 0.1), transparent 18%),
        radial-gradient(circle at right 12%, rgba(255, 174, 0, 0.08), transparent 18%),
        linear-gradient(180deg, #f7fbfd 0%, #ffffff 100%);
}

.submit-paper-main {
    padding: calc(var(--header-height) + 2rem) 1.5rem 3.5rem;
}

.submit-paper-shell {
    width: min(100%, 1320px);
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 1.5rem;
    align-items: start;
}

.submit-paper-form-panel {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 251, 253, 0.96));
    border: 1px solid rgba(18, 76, 135, 0.08);
    border-radius: 24px;
    box-shadow: 0 24px 60px rgba(12, 47, 92, 0.08);
    padding: 1.35rem;
}

.submit-paper-form-inner {
    border: 1px solid rgba(18, 76, 135, 0.06);
    border-radius: 18px;
    padding: 1.35rem;
    background:
        radial-gradient(circle at top right, rgba(23, 184, 197, 0.05), transparent 24%),
        #ffffff;
}

.submit-paper-heading {
    text-align: center;
    font-size: clamp(2rem, 3vw, 2.8rem);
    color: #0c2f5c;
    margin-bottom: 0.6rem;
    line-height: 1.02;
}

.submit-paper-note {
    margin: 0 auto 1.5rem;
    max-width: 78ch;
    color: #4f6272;
    font-size: 0.95rem;
    line-height: 1.7;
    font-weight: 500;
    text-align: center;
}

.submit-paper-section {
    margin-top: 1.9rem;
}

.submit-paper-section-title {
    margin: 0 0 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(18, 76, 135, 0.14);
    color: #23364a;
    font-size: 1.35rem;
}

.submit-paper-helper {
    margin: 0 0 1rem;
    color: #3766b2;
    font-size: 0.83rem;
    line-height: 1.65;
}

.submit-paper-inline-note {
    color: #6b7280;
    font-size: 0.76rem;
    line-height: 1.5;
}

.submit-paper-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
}

.submit-paper-field {
    display: grid;
    gap: 0.45rem;
}

.submit-paper-field.full {
    grid-column: 1 / -1;
}

.submit-paper-field label,
.submit-paper-table th {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 700;
}

.submit-paper-input,
.submit-paper-select,
.submit-paper-textarea {
    width: 100%;
    padding: 0.9rem 0.95rem;
    border: 1px solid rgba(148, 163, 184, 0.45);
    border-radius: 10px;
    background: #fbfdff;
    color: #1f2937;
    font: inherit;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.submit-paper-input:focus,
.submit-paper-select:focus,
.submit-paper-textarea:focus,
.submit-paper-table input:focus {
    outline: none;
    border-color: rgba(23, 184, 197, 0.7);
    box-shadow: 0 0 0 4px rgba(23, 184, 197, 0.12);
    background: #ffffff;
}

.submit-paper-textarea {
    min-height: 132px;
    resize: vertical;
}

.submit-paper-upload-note {
    color: #6b7280;
    font-size: 0.75rem;
}

.submit-paper-table-wrap {
    overflow-x: auto;
}

.submit-paper-author-cards {
    display: none;
}

.submit-paper-table {
    width: 100%;
    border-collapse: collapse;
    background: #ffffff;
    border-radius: 14px;
    overflow: hidden;
}

.submit-paper-table th,
.submit-paper-table td {
    border: 1px solid rgba(148, 163, 184, 0.32);
    padding: 0.55rem;
    text-align: left;
    white-space: nowrap;
}

.submit-paper-table th {
    background: #f3f8fb;
}

.submit-paper-table input {
    width: 100%;
    min-width: 82px;
    padding: 0.62rem 0.55rem;
    border: 1px solid rgba(148, 163, 184, 0.45);
    border-radius: 8px;
    background: #fbfdff;
    font: inherit;
}

.submit-paper-footnote {
    margin-top: 0.9rem;
    color: #1d4ed8;
    font-size: 0.78rem;
}

.submit-paper-checkbox {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    margin-top: 1.2rem;
    color: #374151;
    font-size: 0.88rem;
    line-height: 1.5;
}

.submit-paper-checkbox a {
    color: #124c87;
    text-decoration: underline;
}

.submit-paper-submit {
    margin-top: 1rem;
    padding: 0.98rem 1.45rem;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, #0f3b68, #1e88c9);
    color: #ffffff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 14px 28px rgba(18, 76, 135, 0.18);
}

.submit-paper-afterword {
    margin-top: 1.8rem;
    display: grid;
    gap: 1.2rem;
    color: #465a6d;
    font-size: 0.92rem;
    line-height: 1.75;
}

.submit-paper-sidebar {
    display: grid;
    gap: 1rem;
}

.submit-paper-sidebar.mobile-only {
    display: none;
}

.submit-paper-action {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 58px;
    border-radius: 14px;
    color: #ffffff;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    text-align: center;
    text-decoration: none;
    box-shadow: 0 12px 30px rgba(12, 47, 92, 0.12);
}

.submit-paper-action.primary {
    background: linear-gradient(135deg, #123b69, #1687c7);
}

.submit-paper-action.secondary {
    background: linear-gradient(135deg, #f59e0b, #ef6c00);
}

.submit-paper-sidebar-card {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(249, 251, 252, 0.94));
    border: 1px solid rgba(18, 76, 135, 0.08);
    border-radius: 18px;
    box-shadow: 0 14px 34px rgba(12, 47, 92, 0.06);
    padding: 1.05rem;
}

.submit-paper-sidebar-card h3 {
    margin: 0 0 0.8rem;
    padding-bottom: 0.6rem;
    border-bottom: 3px solid #f5b11b;
    color: #6b7280;
    font-size: 1.02rem;
    font-weight: 800;
    text-transform: uppercase;
}

.submit-paper-callout {
    display: grid;
    gap: 0.6rem;
    color: #334155;
    font-size: 0.88rem;
    line-height: 1.5;
}

.submit-paper-callout strong {
    color: #111827;
}

.submit-paper-logo-pair,
.submit-paper-index-logos {
    display: grid;
    gap: 0.9rem;
    justify-items: start;
    margin-top: 1rem;
}

.submit-paper-logo-pair img,
.submit-paper-index-logos img {
    max-width: 100%;
    height: auto;
    object-fit: contain;
}

.submit-paper-links {
    display: grid;
}

.submit-paper-links a {
    padding: 0.9rem 0.95rem;
    border: 1px solid rgba(18, 76, 135, 0.08);
    color: #374151;
    font-weight: 600;
    border-radius: 10px;
    background: #ffffff;
    margin-bottom: 0.45rem;
}

.submit-paper-template {
    display: flex;
    align-items: center;
    gap: 0.9rem;
}

.submit-paper-template-icon {
    display: grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 12px;
    background: rgba(18, 76, 135, 0.08);
    color: #124c87;
    font-size: 1.8rem;
}

.submit-paper-template-copy strong {
    display: block;
    color: #124c87;
    font-size: 1.45rem;
    line-height: 1;
}

.submit-paper-template-copy span {
    color: #3b82f6;
    font-weight: 800;
}

@media (max-width: 1080px) {
    .submit-paper-shell {
        grid-template-columns: 1fr;
    }

    .submit-paper-sidebar {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
    }
}

@media (max-width: 768px) {
    .submit-paper-main {
        padding: calc(var(--header-height) + 0.85rem) 0.75rem 1.75rem;
    }

    .submit-paper-grid,
    .submit-paper-sidebar {
        grid-template-columns: 1fr;
    }

    .submit-paper-shell {
        gap: 1rem;
    }

    .submit-paper-sidebar.desktop-only {
        display: none;
    }

    .submit-paper-sidebar.mobile-only {
        display: grid;
        margin-bottom: 1rem;
    }

    .submit-paper-form-panel {
        padding: 0.8rem;
        border-radius: 18px;
    }

    .submit-paper-form-inner {
        padding: 0.9rem;
        border-radius: 14px;
    }

    .submit-paper-heading {
        font-size: 1.75rem;
        text-align: left;
    }

    .submit-paper-note {
        margin: 0 0 1.1rem;
        max-width: none;
        text-align: left;
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .submit-paper-section {
        margin-top: 1.45rem;
    }

    .submit-paper-section-title {
        margin-bottom: 0.85rem;
        padding-bottom: 0.6rem;
        font-size: 1.1rem;
    }

    .submit-paper-helper {
        font-size: 0.8rem;
        line-height: 1.55;
    }

    .submit-paper-input,
    .submit-paper-select,
    .submit-paper-textarea {
        padding: 0.85rem 0.9rem;
        font-size: 0.95rem;
    }

    .submit-paper-textarea {
        min-height: 118px;
    }

    .submit-paper-table-wrap {
        display: none;
    }

    .submit-paper-author-cards {
        display: grid;
        gap: 0.85rem;
    }

    .submit-paper-author-card {
        display: grid;
        gap: 0.72rem;
        padding: 0.9rem;
        border: 1px solid rgba(18, 76, 135, 0.1);
        border-radius: 14px;
        background: #fbfdff;
        box-shadow: 0 10px 24px rgba(12, 47, 92, 0.04);
    }

    .submit-paper-author-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
    }

    .submit-paper-author-card-head strong {
        color: #0f3b68;
        font-size: 0.94rem;
    }

    .submit-paper-author-card-head span {
        color: #5b6b7c;
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }

    .submit-paper-author-card-grid {
        display: grid;
        gap: 0.72rem;
    }

    .submit-paper-checkbox {
        align-items: flex-start;
        font-size: 0.84rem;
    }

    .submit-paper-submit {
        width: 100%;
        min-height: 52px;
    }

    .submit-paper-afterword {
        margin-top: 1.4rem;
        gap: 0.9rem;
        font-size: 0.88rem;
        line-height: 1.65;
    }

    .submit-paper-action {
        min-height: 52px;
        border-radius: 12px;
        font-size: 0.82rem;
        padding: 0.9rem;
    }

    .submit-paper-sidebar-card {
        padding: 0.95rem;
        border-radius: 16px;
    }

    .submit-paper-sidebar-card h3 {
        font-size: 0.94rem;
    }

    .submit-paper-callout,
    .submit-paper-links a {
        font-size: 0.84rem;
    }

    .submit-paper-logo-pair,
    .submit-paper-index-logos {
        justify-items: center;
    }

    .submit-paper-template {
        align-items: flex-start;
    }

    .submit-paper-template-icon {
        width: 48px;
        height: 48px;
        font-size: 1.45rem;
    }

    .submit-paper-template-copy strong {
        font-size: 1.15rem;
    }
}

@media (max-width: 560px) {
    .submit-paper-main {
        padding: calc(var(--header-height) + 0.75rem) 0.55rem 1.35rem;
    }

    .submit-paper-form-panel {
        padding: 0.7rem;
    }

    .submit-paper-form-inner {
        padding: 0.8rem;
    }

    .submit-paper-heading {
        font-size: 1.55rem;
        line-height: 1.05;
    }

    .submit-paper-note {
        font-size: 0.86rem;
    }

    .submit-paper-field label,
    .submit-paper-table th {
        font-size: 0.82rem;
    }

    .submit-paper-action {
        font-size: 0.78rem;
        letter-spacing: 0.01em;
    }

    .submit-paper-template {
        gap: 0.7rem;
    }
}
`;

const SubmitPaperPage = () => {
    const [authorCount, setAuthorCount] = useState(2);
    const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
    const authorRows = Array.from({ length: authorCount }, (_, index) => index + 1);

    useHashScroll({
        section: {
            hero: 'submit-paper-hero'
        },
        panel: {
            status: 'paper-status'
        }
    }, 120);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleAuthorCountChange = (event) => {
        const rawValue = Number.parseInt(event.target.value, 10);

        if (Number.isNaN(rawValue)) {
            setAuthorCount(1);
            return;
        }

        setAuthorCount(Math.min(5, Math.max(1, rawValue)));
    };

    return (
        <div className="submit-paper-page">
            <style>{submitPaperStyles}</style>
            <Header />
            <main className="submit-paper-main">
                <div className="submit-paper-shell">
                    <aside className="submit-paper-sidebar mobile-only">
                        <a className="submit-paper-action secondary" href={withHeroSection('#/author-guidelines')}>Author Guidelines</a>
                        <a className="submit-paper-action secondary" href="#paper-status">Check Paper Status</a>
                    </aside>

                    <section className="submit-paper-form-panel" id="submit-paper-hero">
                        <div className="submit-paper-form-inner">
                            <h1 className="submit-paper-heading">Submit Your Research to ResearchXplore</h1>
                            <p className="submit-paper-note">
                                Share your manuscript through a cleaner ResearchXplore submission flow. Upload the current draft,
                                add the core author details, and we will keep the corresponding author updated with each
                                editorial checkpoint. For the smoothest review handoff, please submit the paper in `.doc`
                                or `.docx` format and make sure the contact information is accurate.
                            </p>

                            <section className="submit-paper-section">
                                <h2 className="submit-paper-section-title">Paper Details</h2>
                                <div className="submit-paper-grid">
                                    <div className="submit-paper-field full">
                                        <label htmlFor="paper-title">Paper Title *</label>
                                        <input id="paper-title" className="submit-paper-input" placeholder="Please write Paper Title" />
                                    </div>

                                    <div className="submit-paper-field full">
                                        <label htmlFor="paper-abstract">Paper Abstract *</label>
                                        <textarea id="paper-abstract" className="submit-paper-textarea" placeholder="Abstract of the paper" />
                                    </div>

                                    <div className="submit-paper-field full">
                                        <label htmlFor="paper-keywords">Keywords</label>
                                        <input id="paper-keywords" className="submit-paper-input" placeholder="Keywords" />
                                    </div>

                                    <div className="submit-paper-field full">
                                        <label htmlFor="paper-area">Research Area or Subject *</label>
                                        <select id="paper-area" className="submit-paper-select" defaultValue="">
                                            <option value="" disabled>Select research area...</option>
                                            <option>Engineering</option>
                                            <option>Medical / Pharmacy</option>
                                            <option>Business Administration</option>
                                            <option>Physical Science</option>
                                            <option>Computer Applications</option>
                                            <option>Arts</option>
                                            <option>Biology</option>
                                            <option>Chemistry</option>
                                            <option>Pharmacy</option>
                                            <option>Agriculture</option>
                                            <option>Physics</option>
                                            <option>Education</option>
                                            <option>Law</option>
                                            <option>Mathematics</option>
                                            <option>Education</option>
                                            <option>Economics</option>
                                            <option>Library Science</option>
                                            <option>Architecture</option>
                                            <option>Sociology</option>
                                            <option>Other</option>
                                        </select>
                                    </div>

                                    <div className="submit-paper-field full">
                                        <label htmlFor="author-count">Number of Authors *</label>
                                        <input
                                            id="author-count"
                                            className="submit-paper-input"
                                            type="number"
                                            min="1"
                                            max="5"
                                            value={authorCount}
                                            onChange={handleAuthorCountChange}
                                        />
                                        <span className="submit-paper-inline-note">A maximum of 5 authors can be entered in the form. If there are more, include them in the research paper document.</span>
                                    </div>

                                    <div className="submit-paper-field full">
                                        <label htmlFor="paper-upload">Select Research Paper for Upload *</label>
                                        <input id="paper-upload" className="submit-paper-input" type="file" />
                                        <span className="submit-paper-upload-note">Allowed: .doc, .docx, .odt</span>
                                    </div>
                                </div>
                            </section>

                            <section className="submit-paper-section">
                                <h2 className="submit-paper-section-title">Authors&apos; Details</h2>
                                <p className="submit-paper-helper">
                                    Add the corresponding author in row 1. This person receives submission updates,
                                    review notices, and publication follow-ups. Use clean professional names without titles.
                                </p>
                                {isMobile ? (
                                    <div className="submit-paper-author-cards">
                                        {authorRows.map((row) => (
                                            <div key={row} className="submit-paper-author-card">
                                                <div className="submit-paper-author-card-head">
                                                    <strong>Author {row}</strong>
                                                    <span>{row === 1 ? 'Corresponding' : 'Co-author'}</span>
                                                </div>
                                                <div className="submit-paper-author-card-grid">
                                                    <div className="submit-paper-field">
                                                        <label>Name *</label>
                                                        <input className="submit-paper-input" placeholder="Full Name" />
                                                    </div>
                                                    <div className="submit-paper-field">
                                                        <label>Designation *</label>
                                                        <input className="submit-paper-input" />
                                                    </div>
                                                    <div className="submit-paper-field">
                                                        <label>Organization *</label>
                                                        <input className="submit-paper-input" />
                                                    </div>
                                                    <div className="submit-paper-field">
                                                        <label>Email *</label>
                                                        <input className="submit-paper-input" />
                                                    </div>
                                                    <div className="submit-paper-field">
                                                        <label>Mobile *</label>
                                                        <input className="submit-paper-input" />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="submit-paper-table-wrap">
                                        <table className="submit-paper-table">
                                            <thead>
                                                <tr>
                                                    <th>S.No.</th>
                                                    <th>Name *</th>
                                                    <th>Designation *</th>
                                                    <th>Organization *</th>
                                                    <th>Email *</th>
                                                    <th>Mobile *</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {authorRows.map((row) => (
                                                    <tr key={row}>
                                                        <td>{row}</td>
                                                        <td><input placeholder="(Full Name)" /></td>
                                                        <td><input /></td>
                                                        <td><input /></td>
                                                        <td><input /></td>
                                                        <td><input /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>

                            <section className="submit-paper-section">
                                <h2 className="submit-paper-section-title">Address for Communication *</h2>
                                <p className="submit-paper-helper">Fill the corresponding author&apos;s current contact details.</p>
                                <div className="submit-paper-grid">
                                    <div className="submit-paper-field">
                                        <label htmlFor="country">Country *</label>
                                        <select id="country" className="submit-paper-select" defaultValue="">
                                            <option value="" disabled>Select country...</option>
                                            <option>India</option>
                                            <option>United States</option>
                                            <option>United Kingdom</option>
                                        </select>
                                    </div>
                                    <div className="submit-paper-field">
                                        <label htmlFor="state">State/Region *</label>
                                        <input id="state" className="submit-paper-input" placeholder="State / Region / Province" />
                                    </div>
                                    <div className="submit-paper-field">
                                        <label htmlFor="city">City/District *</label>
                                        <input id="city" className="submit-paper-input" placeholder="City / District" />
                                    </div>
                                    <div className="submit-paper-field">
                                        <label htmlFor="postal">Postal Code *</label>
                                        <input id="postal" className="submit-paper-input" placeholder="Postal Code" />
                                    </div>
                                    <div className="submit-paper-field full">
                                        <label htmlFor="address">Full Address *</label>
                                        <input id="address" className="submit-paper-input" placeholder="(excluding country/state/city info)" />
                                    </div>
                                </div>

                                <label className="submit-paper-checkbox">
                                    <input type="checkbox" />
                                    <span>
                                        I confirm this submission follows the <a href={withHeroSection('#/policies')}>ResearchXplore submission policies</a>
                                        and that the manuscript details are accurate.
                                    </span>
                                </label>

                                <button className="submit-paper-submit">Submit Manuscript</button>
                            </section>
                        </div>

                        <div className="submit-paper-afterword">
                            <p>
                                Need help before submitting? Use the live editorial support channel inside ResearchXplore or reach
                                out through the submission desk for document, formatting, or workflow questions.
                            </p>
                            <p>
                                ResearchXplore is built to reduce friction at the earliest stage of publishing: cleaner uploads,
                                clearer status visibility, and a submission path that is easier to follow from first draft to
                                final decision.
                            </p>
                            <p>
                                The goal is not just collection of files. ResearchXplore keeps the publishing journey readable,
                                current, and structured, so authors, reviewers, and editors can move with better context and
                                stronger momentum.
                            </p>
                        </div>
                    </section>

                    <aside className="submit-paper-sidebar desktop-only">
                        <a className="submit-paper-action secondary" href={withHeroSection('#/author-guidelines')}>Author Guidelines</a>
                        <a className="submit-paper-action secondary" href="#paper-status">Check Paper Status</a>

                        <section className="submit-paper-sidebar-card">
                            <h3>ResearchXplore Flow</h3>
                            <div className="submit-paper-callout">
                                <p><strong>Clear submissions. Live visibility. Less friction.</strong></p>
                                <p><strong>Submission Window:</strong> Open for current manuscripts and revised drafts.</p>
                                <p><strong>Status Rhythm:</strong> Built for faster visibility after upload and during review.</p>
                                <p><strong>Editorial Signals:</strong> Cleaner metadata, stronger handoff, current progress updates.</p>
                                <div className="submit-paper-logo-pair">
                                    <img src={crossrefLogo} alt="Crossref" />
                                    <img src={doajLogo} alt="DOAJ" />
                                </div>
                                <p><strong>Metadata Ready:</strong> Structured for wider discovery and indexing handoff.</p>
                                <p><strong>Publishing Mode:</strong> Current, readable, submission-first workflow.</p>
                            </div>
                        </section>

                        <section className="submit-paper-sidebar-card">
                            <h3>Important Links</h3>
                            <div className="submit-paper-links">
                                {usefulLinks.map((link) => (
                                    <a key={link.label} href={link.href}>{link.label}</a>
                                ))}
                            </div>
                        </section>

                        <section className="submit-paper-sidebar-card">
                            <h3>Article Template</h3>
                            <div className="submit-paper-template">
                                <div className="submit-paper-template-icon">📄</div>
                                <div className="submit-paper-template-copy">
                                    <strong>Submission</strong>
                                    <span>Template</span>
                                </div>
                            </div>
                        </section>

                        <section className="submit-paper-sidebar-card" id="paper-status">
                            <h3>Indexing Signals</h3>
                            <div className="submit-paper-index-logos">
                                <img src={scholarLogo} alt="Google Scholar" />
                                <img src={semanticScholarLogo} alt="Semantic Scholar" />
                                <img src={researchGateLogo} alt="ResearchGate" />
                                <img src={crossrefLogo} alt="Crossref" />
                                <img src={doajLogo} alt="DOAJ" />
                            </div>
                        </section>
                    </aside>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SubmitPaperPage;
