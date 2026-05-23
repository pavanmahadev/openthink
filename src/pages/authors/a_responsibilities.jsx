import React, { useEffect } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useHashScroll } from '../../utils/hashScroll';

const authorshipCriteria = [
    {
        step: '01',
        title: 'Shape the work',
        body: 'Make substantial contributions to the conception or design of the study, or to the acquisition, analysis, or interpretation of data.'
    },
    {
        step: '02',
        title: 'Write the thinking',
        body: 'Draft the manuscript or revise it critically so the intellectual content is genuinely strengthened.'
    },
    {
        step: '03',
        title: 'Approve the final version',
        body: 'Review and approve the final version that will be published under the author list.'
    },
    {
        step: '04',
        title: 'Stand behind the record',
        body: 'Agree to be accountable for all aspects of the work, including its accuracy and integrity.'
    }
];

const responsibilityCards = [
    {
        title: 'CRediT Transparency',
        body: 'Every submission should include a Contributor Roles Taxonomy statement so each person\'s real role is visible, from software to formal analysis.',
        tone: 'teal'
    },
    {
        title: 'Originality First',
        body: 'Manuscripts must be original, unpublished, and not under consideration elsewhere. Redundant publication is not allowed.',
        tone: 'navy'
    },
    {
        title: 'Data That Can Be Verified',
        body: 'Authors may be asked to share raw data for editorial review and should include a Data Availability Statement in the paper.',
        tone: 'orange'
    }
];

const conductStyles = `
.responsibilities-page {
    --resp-navy: #00417c;
    --resp-teal: #00c5cc;
    --resp-orange: #ffac00;
    --resp-red: #ff4b1f;
    --resp-ink: #12263f;
    --resp-muted: #5c6d7e;
    --resp-surface: #ffffff;
    --resp-surface-soft: #f7fbfd;
    --resp-line: rgba(0, 65, 124, 0.08);
    min-height: 100vh;
    background:
        radial-gradient(circle at 8% 8%, rgba(0, 197, 204, 0.08), transparent 18%),
        radial-gradient(circle at 92% 14%, rgba(0, 65, 124, 0.08), transparent 22%),
        linear-gradient(180deg, #fbfeff 0%, #f3f9fc 100%);
    color: var(--resp-ink);
}

.responsibilities-main {
    padding: calc(var(--header-height) + 1.35rem) 1.25rem 4rem;
}

.responsibilities-shell {
    width: min(1160px, 100%);
    margin: 0 auto;
    display: grid;
    gap: 1.15rem;
}

.responsibilities-hero,
.responsibilities-section,
.responsibilities-note {
    position: relative;
    overflow: hidden;
    border-radius: 30px;
    border: 1px solid var(--resp-line);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 20px 46px rgba(0, 65, 124, 0.05);
}

.responsibilities-hero {
    padding: 1.5rem;
}

.responsibilities-hero::before,
.responsibilities-section::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.responsibilities-hero::before {
    background:
        radial-gradient(circle at top right, rgba(0, 197, 204, 0.10), transparent 24%),
        linear-gradient(180deg, rgba(0, 65, 124, 0.03), transparent 42%);
}

.responsibilities-hero-grid,
.responsibilities-cards,
.responsibilities-criteria-grid,
.responsibilities-columns {
    position: relative;
    z-index: 1;
}

.responsibilities-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.46fr);
    gap: 1rem;
    align-items: start;
}

.responsibilities-kicker,
.responsibilities-label,
.responsibilities-pill {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 0.42rem 0.8rem;
    border-radius: 999px;
    border: 1px solid rgba(0, 65, 124, 0.08);
    background: rgba(255, 255, 255, 0.92);
    color: var(--resp-navy);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.responsibilities-copy {
    display: grid;
    gap: 0.95rem;
}

.responsibilities-title {
    margin: 0;
    max-width: 11ch;
    font-size: clamp(2.7rem, 6vw, 5rem);
    line-height: 0.92;
    letter-spacing: -0.075em;
    color: var(--resp-ink);
}

.responsibilities-title span {
    color: var(--resp-navy);
}

.responsibilities-lead {
    margin: 0;
    max-width: 62ch;
    color: var(--resp-muted);
    font-size: 1rem;
    line-height: 1.8;
}

.responsibilities-pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
}

.responsibilities-pill:nth-child(2) {
    border-color: rgba(0, 197, 204, 0.18);
    color: #007d85;
}

.responsibilities-pill:nth-child(3) {
    border-color: rgba(255, 172, 0, 0.18);
    color: #a36800;
}

.responsibilities-hero-aside {
    display: grid;
    gap: 0.85rem;
}

.responsibilities-orbit {
    position: relative;
    display: grid;
    gap: 0.9rem;
    padding: 1.1rem;
    border-radius: 26px;
    border: 1px solid rgba(0, 65, 124, 0.08);
    background:
        radial-gradient(circle at 50% 45%, rgba(0, 197, 204, 0.10), transparent 24%),
        linear-gradient(180deg, rgba(247, 252, 253, 0.98), rgba(255, 255, 255, 0.98));
}

.responsibilities-orbit-stage {
    position: relative;
    min-height: 320px;
}

.responsibilities-orbit-core {
    display: grid;
    place-items: center;
    width: 136px;
    aspect-ratio: 1;
    margin: 0;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: linear-gradient(135deg, var(--resp-navy), #18679b);
    color: #ffffff;
    text-align: center;
    font-size: 0.92rem;
    font-weight: 800;
    line-height: 1.35;
    box-shadow: 0 20px 34px rgba(0, 65, 124, 0.18);
}

.responsibilities-orbit-dot {
    position: absolute;
    display: grid;
    place-items: center;
    width: 62px;
    aspect-ratio: 1;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 800;
    color: #ffffff;
    box-shadow: 0 14px 22px rgba(0, 65, 124, 0.14);
}

.responsibilities-orbit-dot.is-one {
    top: 0.2rem;
    left: 1rem;
    background: var(--resp-teal);
}

.responsibilities-orbit-dot.is-two {
    top: 1rem;
    right: 0.6rem;
    background: var(--resp-navy);
}

.responsibilities-orbit-dot.is-three {
    bottom: 0.35rem;
    left: 1.2rem;
    background: var(--resp-orange);
    color: var(--resp-ink);
}

.responsibilities-orbit-dot.is-four {
    bottom: 0.2rem;
    right: 0.9rem;
    background: var(--resp-red);
}

.responsibilities-orbit-note {
    margin: 0;
    color: var(--resp-muted);
    text-align: center;
    font-size: 0.9rem;
    line-height: 1.65;
    padding-inline: 0.35rem;
}

.responsibilities-section {
    padding: 1.35rem;
}

.responsibilities-section::before {
    background: linear-gradient(180deg, rgba(0, 197, 204, 0.03), transparent 26%);
}

.responsibilities-heading {
    display: grid;
    gap: 0.72rem;
    margin-bottom: 1rem;
}

.responsibilities-heading h2,
.responsibilities-card h3,
.responsibilities-criterion h3,
.responsibilities-column-card h3 {
    margin: 0;
    color: var(--resp-ink);
    letter-spacing: -0.03em;
}

.responsibilities-heading h2 {
    font-size: clamp(1.7rem, 3vw, 2.35rem);
}

.responsibilities-heading p,
.responsibilities-card p,
.responsibilities-criterion p,
.responsibilities-column-card p,
.responsibilities-note {
    margin: 0;
    color: var(--resp-muted);
    font-size: 0.95rem;
    line-height: 1.74;
}

.responsibilities-cards,
.responsibilities-criteria-grid,
.responsibilities-columns {
    display: grid;
    gap: 0.95rem;
}

.responsibilities-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.responsibilities-card,
.responsibilities-criterion,
.responsibilities-column-card {
    position: relative;
    padding: 1rem;
    border-radius: 24px;
    background: var(--resp-surface-soft);
    border: 1px solid rgba(0, 65, 124, 0.08);
}

.responsibilities-card::before,
.responsibilities-criterion::before,
.responsibilities-column-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
}

.responsibilities-card.is-teal::before {
    background: linear-gradient(180deg, rgba(0, 197, 204, 0.07), transparent 34%);
}

.responsibilities-card.is-navy::before {
    background: linear-gradient(180deg, rgba(0, 65, 124, 0.06), transparent 34%);
}

.responsibilities-card.is-orange::before {
    background: linear-gradient(180deg, rgba(255, 172, 0, 0.09), transparent 34%);
}

.responsibilities-card h3,
.responsibilities-card p,
.responsibilities-criterion h3,
.responsibilities-criterion p,
.responsibilities-column-card h3,
.responsibilities-column-card p {
    position: relative;
    z-index: 1;
}

.responsibilities-criteria-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
}

.responsibilities-criterion {
    display: grid;
    gap: 0.75rem;
    min-height: 100%;
}

.responsibilities-step {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    aspect-ratio: 1;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(0, 65, 124, 0.10), rgba(0, 197, 204, 0.14));
    color: var(--resp-navy);
    font-size: 0.92rem;
    font-weight: 800;
}

.responsibilities-criterion-note {
    padding: 0.95rem 1rem;
    border-radius: 22px;
    background: linear-gradient(135deg, rgba(255, 172, 0, 0.10), rgba(255, 75, 31, 0.08));
    border: 1px solid rgba(255, 172, 0, 0.18);
    color: #754c00;
    font-size: 0.92rem;
    line-height: 1.65;
}

.responsibilities-columns {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
}

.responsibilities-column-stack {
    display: grid;
    gap: 0.95rem;
}

.responsibilities-column-card {
    display: grid;
    gap: 0.55rem;
}

.responsibilities-highlight {
    color: var(--resp-navy);
    font-weight: 700;
}

.responsibilities-note {
    padding: 1rem 1.1rem;
    background:
        linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(244, 251, 252, 0.98));
}

@media (max-width: 1040px) {
    .responsibilities-hero-grid,
    .responsibilities-columns,
    .responsibilities-cards,
    .responsibilities-criteria-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .responsibilities-main {
        padding: calc(var(--header-height) + 0.9rem) 0.8rem 2.5rem;
    }

    .responsibilities-hero,
    .responsibilities-section,
    .responsibilities-note {
        border-radius: 22px;
    }

    .responsibilities-hero,
    .responsibilities-section {
        padding: 1rem;
    }

    .responsibilities-title {
        font-size: clamp(2.1rem, 10vw, 3.4rem);
    }

    .responsibilities-lead,
    .responsibilities-heading p,
    .responsibilities-card p,
    .responsibilities-criterion p,
    .responsibilities-column-card p,
    .responsibilities-note {
        font-size: 0.89rem;
        line-height: 1.66;
    }
}
`;

const AuthorResponsibilitiesPage = () => {
    useHashScroll({
        section: {
            hero: 'author-responsibilities-hero'
        }
    });

    useEffect(() => {
        document.title = 'Author Responsibilities & Code of Conduct | ResearchXplore';
    }, []);

    return (
        <div className="responsibilities-page">
            <style>{conductStyles}</style>
            <Header />
            <main className="responsibilities-main">
                <div className="responsibilities-shell">
                    <section className="responsibilities-hero" id="author-responsibilities-hero">
                        <div className="responsibilities-hero-grid">
                            <div className="responsibilities-copy">
                                <span className="responsibilities-kicker">Research Ethics</span>
                                <h1 className="responsibilities-title">
                                    Author responsibilities <span>are part of the research itself.</span>
                                </h1>
                                <p className="responsibilities-lead">
                                    Authorship at ResearchXplore carries significant ethical and legal obligations.
                                    We expect clear contribution, honest reporting, original work, and a willingness
                                    to stand behind the published record.
                                </p>
                                <div className="responsibilities-pill-row">
                                    <span className="responsibilities-pill">ICMJE aligned</span>
                                    <span className="responsibilities-pill">CRediT transparency</span>
                                    <span className="responsibilities-pill">Data retention required</span>
                                </div>
                            </div>

                            <aside className="responsibilities-hero-aside">
                                <div className="responsibilities-orbit">
                                    <div className="responsibilities-orbit-stage">
                                        <div className="responsibilities-orbit-dot is-one">01</div>
                                        <div className="responsibilities-orbit-dot is-two">02</div>
                                        <div className="responsibilities-orbit-core">Good authorship</div>
                                        <div className="responsibilities-orbit-dot is-three">03</div>
                                        <div className="responsibilities-orbit-dot is-four">04</div>
                                    </div>
                                    <p className="responsibilities-orbit-note">
                                        Authorship is not a label to hand out. It is a set of responsibilities to meet in full.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </section>

                    <section className="responsibilities-section">
                        <div className="responsibilities-heading">
                            <span className="responsibilities-label">Core Conduct</span>
                            <h2>The standards behind every accepted paper</h2>
                            <p>
                                ResearchXplore expects contribution, transparency, originality, and verifiable evidence
                                to travel together through the full submission and publication process.
                            </p>
                        </div>

                        <div className="responsibilities-cards">
                            {responsibilityCards.map((card) => (
                                <article key={card.title} className={`responsibilities-card is-${card.tone}`}>
                                    <h3>{card.title}</h3>
                                    <p>{card.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="responsibilities-section">
                        <div className="responsibilities-heading">
                            <span className="responsibilities-label">Criteria For Authorship</span>
                            <h2>All four ICMJE conditions must be met</h2>
                            <p>
                                A person should be listed as an author only if they satisfy every one of these criteria,
                                not just a selected part of the work.
                            </p>
                        </div>

                        <div className="responsibilities-criteria-grid">
                            {authorshipCriteria.map((item) => (
                                <article key={item.step} className="responsibilities-criterion">
                                    <span className="responsibilities-step">{item.step}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.body}</p>
                                </article>
                            ))}
                        </div>

                        <p className="responsibilities-criterion-note">
                            Note: Acquisition of funding or general supervision alone does not justify authorship.
                        </p>
                    </section>

                    <section className="responsibilities-section">
                        <div className="responsibilities-heading">
                            <span className="responsibilities-label">Reporting & Recordkeeping</span>
                            <h2>Make contribution visible. Make evidence durable.</h2>
                            <p>
                                Clear authorship statements and accessible evidence protect the integrity of the scholarly record.
                            </p>
                        </div>

                        <div className="responsibilities-columns">
                            <div className="responsibilities-column-stack">
                                <article className="responsibilities-column-card">
                                    <h3>Transparency in Reporting (CRediT)</h3>
                                    <p>
                                        Authors must provide a <span className="responsibilities-highlight">Contributor Roles Taxonomy (CRediT)</span> statement.
                                        This helps recognize each individual&apos;s exact role, whether that contribution was software,
                                        formal analysis, methodology, writing, supervision, or visualization.
                                    </p>
                                    <p>
                                        The purpose is simple: prevent <span className="responsibilities-highlight">gift authorship</span> and
                                        <span className="responsibilities-highlight"> ghost authorship</span> by making contribution transparent.
                                    </p>
                                </article>

                                <article className="responsibilities-column-card">
                                    <h3>Data Access and Retention</h3>
                                    <p>
                                        Authors may be requested to provide the raw data associated with the manuscript for editorial review.
                                        ResearchXplore also encourages data deposit in recognized repositories such as Figshare, Dryad, or GitHub.
                                    </p>
                                    <p>
                                        Every manuscript should include a <span className="responsibilities-highlight">Data Availability Statement</span>,
                                        and authors must retain research data for a minimum of <span className="responsibilities-highlight">five years</span>
                                        after publication.
                                    </p>
                                </article>
                            </div>

                            <div className="responsibilities-column-stack">
                                <article className="responsibilities-column-card">
                                    <h3>Originality and Concurrent Submissions</h3>
                                    <p>
                                        By submitting to ResearchXplore, authors certify that the manuscript is original and not under
                                        review by another journal at the same time.
                                    </p>
                                    <p>
                                        Redundant publication is strictly prohibited, including submission of essentially the same study
                                        in another language or in only slightly altered form.
                                    </p>
                                </article>

                                <article className="responsibilities-column-card">
                                    <h3>When the work extends a conference paper</h3>
                                    <p>
                                        If the manuscript builds on a previously published conference paper, that prior version must be disclosed.
                                    </p>
                                    <p>
                                        The journal submission should contain at least <span className="responsibilities-highlight">30% to 40% new content</span>,
                                        showing meaningful advancement rather than repackaging.
                                    </p>
                                </article>
                            </div>
                        </div>
                    </section>

                    <div className="responsibilities-note">
                        ResearchXplore treats authorship as a public trust: list only real contributors, disclose the shape of the work honestly,
                        and keep the supporting evidence available long after publication.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AuthorResponsibilitiesPage;
