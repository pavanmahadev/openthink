import React, { useEffect } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import PolicyHero from './PolicyHero';
import IntegrityMatrix from './IntegrityMatrix';
import ReviewFlow from './ReviewFlow';
import GovernanceRail from './GovernanceRail';
import {
    correctionTracks,
    decisionCards,
    governanceCards,
    integritySignals,
    policyFacts,
    policyHighlights,
    reviewStages
} from './data';
import { useHashScroll } from '../../utils/hashScroll';

const policyStyles = `
.policies-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at 12% 10%, rgba(194, 167, 120, 0.10), transparent 24%),
        radial-gradient(circle at 86% 8%, rgba(32, 32, 30, 0.05), transparent 18%),
        linear-gradient(180deg, #f5f2eb 0%, #fbfaf7 46%, #f2efe8 100%);
}

.policies-main {
    padding: calc(var(--header-height) + 1.4rem) 1.25rem 4rem;
}

.policies-shell {
    width: min(1160px, 100%);
    margin: 0 auto;
    display: grid;
    gap: 1.4rem;
}

.policies-reveal {
    --reveal-y: 42px;
    --reveal-scale: 0.985;
    opacity: 0;
    transform: translate3d(0, calc(var(--parallax-offset, 0px) + var(--reveal-y)), 0) scale(var(--reveal-scale));
    transition:
        opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: opacity, transform;
}

.policies-reveal.is-visible {
    --reveal-y: 0px;
    --reveal-scale: 1;
    opacity: 1;
    transform: translate3d(0, calc(var(--parallax-offset, 0px) + var(--reveal-y)), 0) scale(var(--reveal-scale));
}

.policies-parallax-panel,
.policies-parallax-layer {
    --parallax-offset: 0px;
    transform: translate3d(0, var(--parallax-offset), 0);
    will-change: transform;
}

.policies-parallax-layer-deep {
    transform: translate3d(0, calc(var(--parallax-offset) * 1.15), 0);
}

.policies-hover-lift {
    transition:
        transform 0.32s ease,
        box-shadow 0.32s ease,
        border-color 0.32s ease;
}

.policies-hover-lift:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 34px rgba(31, 28, 24, 0.08);
    border-color: rgba(38, 35, 31, 0.14);
}

.policies-hero-panel,
.policies-section-shell {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    border: 1px solid rgba(32, 30, 27, 0.08);
    box-shadow: 0 24px 46px rgba(31, 28, 24, 0.06);
}

.policies-hero-panel {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
    gap: 1.4rem;
    padding: 1.6rem;
    background:
        radial-gradient(circle at top right, rgba(194, 167, 120, 0.16), transparent 26%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.86), rgba(249, 247, 241, 0.96));
    color: #1f1d1a;
    isolation: isolate;
}

.policies-hero-panel::before,
.policies-section-shell::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.policies-hero-panel::before {
    background:
        linear-gradient(90deg, rgba(32, 30, 27, 0.04) 1px, transparent 1px),
        linear-gradient(rgba(32, 30, 27, 0.04) 1px, transparent 1px);
    background-size: 32px 32px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.34), transparent 92%);
}

.policies-hero-panel::after {
    content: '';
    position: absolute;
    right: 6%;
    top: -6%;
    width: 220px;
    height: 220px;
    border-radius: 999px;
    background: radial-gradient(circle, rgba(194, 167, 120, 0.22), rgba(194, 167, 120, 0));
    filter: blur(8px);
    pointer-events: none;
    animation: policiesHeroFloat 11s ease-in-out infinite;
}

.policies-hero-copy,
.policies-hero-aside,
.policies-timeline-panel,
.policies-decisions-panel,
.policies-governance-panel,
.policies-corrections-card {
    position: relative;
    z-index: 1;
}

.policies-hero-copy {
    display: grid;
    gap: 1rem;
}

.policies-kicker,
.policies-section-heading span,
.policies-corrections-kicker,
.policies-card-tag {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 0.42rem 0.78rem;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.policies-kicker {
    background: rgba(194, 167, 120, 0.10);
    border: 1px solid rgba(194, 167, 120, 0.18);
    color: #5b4b31;
}

.policies-title {
    margin: 0;
    max-width: 12ch;
    font-size: clamp(2.7rem, 6vw, 5rem);
    line-height: 0.92;
    letter-spacing: -0.06em;
    color: #181714;
}

.policies-title span {
    color: #8f7652;
}

.policies-lead {
    margin: 0;
    max-width: 62ch;
    color: #5e574d;
    font-size: 1rem;
    line-height: 1.82;
}

.policies-pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.58rem;
}

.policies-pill {
    display: inline-flex;
    align-items: center;
    padding: 0.52rem 0.82rem;
    border-radius: 999px;
    border: 1px solid rgba(32, 30, 27, 0.08);
    background: rgba(255, 255, 255, 0.7);
    color: #403a33;
    font-size: 0.76rem;
    font-weight: 600;
}

.policies-promise {
    max-width: 64ch;
    padding: 1rem 1.05rem;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.56);
    border: 1px solid rgba(32, 30, 27, 0.08);
    color: #544c43;
    font-size: 0.92rem;
    line-height: 1.7;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

.policies-promise strong {
    color: #1a1916;
}

.policies-hero-aside {
    display: grid;
    gap: 0.9rem;
    align-content: start;
}

.policies-fact-card,
.policies-signal-card {
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.62);
    border: 1px solid rgba(32, 30, 27, 0.08);
    backdrop-filter: blur(12px);
}

.policies-fact-card {
    padding: 1rem;
}

.policies-fact-heading {
    margin: 0 0 0.75rem;
    color: #746b5f;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.policies-fact-list {
    display: grid;
    gap: 0.8rem;
}

.policies-fact-item {
    display: grid;
    gap: 0.22rem;
}

.policies-fact-item span {
    color: #8f877b;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.policies-fact-item strong {
    color: #201f1b;
    font-size: 0.92rem;
    line-height: 1.5;
}

.policies-signal-card {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.95rem 1rem;
    color: #4f483f;
    font-size: 0.9rem;
    line-height: 1.6;
}

.policies-signal-dot {
    width: 0.68rem;
    height: 0.68rem;
    border-radius: 999px;
    background: #b89d72;
    box-shadow: 0 0 0 8px rgba(184, 157, 114, 0.16);
    flex: 0 0 auto;
}

.policies-section-shell {
    padding: 1.45rem;
    background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(248, 246, 241, 0.96)),
        linear-gradient(180deg, rgba(194, 167, 120, 0.04), rgba(255, 255, 255, 0));
}

.policies-section-shell::before {
    background:
        radial-gradient(circle at right top, rgba(194, 167, 120, 0.10), transparent 24%),
        linear-gradient(90deg, rgba(32, 30, 27, 0.03) 1px, transparent 1px);
    background-size: auto, 34px 34px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.42), transparent 92%);
}

.policies-section-heading {
    display: grid;
    gap: 0.75rem;
    margin-bottom: 1.1rem;
}

.policies-section-heading span,
.policies-card-tag,
.policies-corrections-kicker {
    color: #6b5737;
    background: rgba(194, 167, 120, 0.12);
    border: 1px solid rgba(194, 167, 120, 0.16);
}

.policies-section-heading h2,
.policies-integrity-card h3,
.policies-timeline-copy h3,
.policies-decision-head h3,
.policies-governance-card h3 {
    margin: 0;
    color: #181714;
    letter-spacing: -0.03em;
}

.policies-section-heading h2 {
    font-size: clamp(1.7rem, 3vw, 2.5rem);
}

.policies-section-heading p,
.policies-integrity-card p,
.policies-timeline-copy p,
.policies-decision-card p,
.policies-governance-card p,
.policies-correction-item p,
.policies-corrections-note {
    margin: 0;
    color: #625b52;
    font-size: 0.95rem;
    line-height: 1.72;
}

.policies-integrity-grid,
.policies-governance-grid {
    display: grid;
    gap: 1rem;
}

.policies-integrity-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.policies-integrity-card,
.policies-governance-card,
.policies-decision-card,
.policies-corrections-card {
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.76);
    border: 1px solid rgba(32, 30, 27, 0.08);
    box-shadow: 0 14px 28px rgba(31, 28, 24, 0.04);
}

.policies-integrity-card,
.policies-governance-card,
.policies-decision-card {
    padding: 1rem;
}

.policies-integrity-card {
    display: grid;
    gap: 0.75rem;
}

.policies-flow-layout,
.policies-governance-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(300px, 0.9fr);
    gap: 1rem;
}

.policies-timeline {
    display: grid;
    gap: 0.9rem;
}

.policies-timeline-item {
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr);
    gap: 0.9rem;
    align-items: start;
}

.policies-timeline-step {
    display: grid;
    place-items: center;
    min-height: 72px;
    border-radius: 20px;
    background: linear-gradient(180deg, #26231f, #34302a);
    color: #f7f3ec;
    font-size: 1.05rem;
    font-weight: 800;
    box-shadow: 0 12px 24px rgba(31, 28, 24, 0.12);
}

.policies-timeline-copy {
    padding: 0.9rem 1rem;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(32, 30, 27, 0.08);
}

.policies-timeline-copy h3,
.policies-decision-head {
    margin-bottom: 0.45rem;
}

.policies-decision-stack,
.policies-correction-list {
    display: grid;
    gap: 0.8rem;
}

.policies-decision-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
}

.policies-decision-head span {
    display: inline-flex;
    align-items: center;
    padding: 0.35rem 0.55rem;
    border-radius: 999px;
    background: rgba(194, 167, 120, 0.12);
    color: #725e3f;
    font-size: 0.72rem;
    font-weight: 800;
}

.policies-governance-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.policies-corrections-card {
    padding: 1.05rem;
}

.policies-correction-item {
    display: grid;
    gap: 0.2rem;
    padding-bottom: 0.8rem;
    border-bottom: 1px solid rgba(32, 30, 27, 0.08);
}

.policies-correction-item:last-child {
    padding-bottom: 0;
    border-bottom: none;
}

.policies-correction-item strong {
    color: #211f1b;
    font-size: 0.96rem;
}

.policies-corrections-note {
    margin-top: 0.95rem;
    padding-top: 0.95rem;
    border-top: 1px solid rgba(32, 30, 27, 0.08);
}

.policies-footer-note {
    padding: 1rem 1.1rem;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.58);
    border: 1px solid rgba(32, 30, 27, 0.08);
    color: #5b544a;
    font-size: 0.92rem;
    line-height: 1.7;
}

@keyframes policiesHeroFloat {
    0%,
    100% {
        transform: translate3d(0, 0, 0) scale(1);
    }

    50% {
        transform: translate3d(0, 18px, 0) scale(1.05);
    }
}

@media (max-width: 980px) {
    .policies-hero-panel,
    .policies-flow-layout,
    .policies-governance-layout,
    .policies-integrity-grid,
    .policies-governance-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .policies-main {
        padding: calc(var(--header-height) + 0.9rem) 0.8rem 2.5rem;
    }

    .policies-shell {
        gap: 1rem;
    }

    .policies-hero-panel,
    .policies-section-shell {
        padding: 1rem;
        border-radius: 22px;
    }

    .policies-title {
        font-size: clamp(2.1rem, 10vw, 3.2rem);
    }

    .policies-lead,
    .policies-section-heading p,
    .policies-integrity-card p,
    .policies-timeline-copy p,
    .policies-decision-card p,
    .policies-governance-card p,
    .policies-correction-item p,
    .policies-corrections-note,
    .policies-footer-note {
        font-size: 0.89rem;
        line-height: 1.64;
    }

    .policies-timeline-item {
        grid-template-columns: 60px minmax(0, 1fr);
    }

    .policies-timeline-step {
        min-height: 60px;
        border-radius: 16px;
    }

    .policies-decision-head {
        align-items: flex-start;
        flex-direction: column;
    }
}

@media (max-width: 520px) {
    .policies-main {
        padding: calc(var(--header-height) + 0.7rem) 0.65rem 2rem;
    }

    .policies-kicker,
    .policies-section-heading span,
    .policies-corrections-kicker,
    .policies-card-tag {
        font-size: 0.66rem;
        letter-spacing: 0.06em;
    }

    .policies-fact-card,
    .policies-signal-card,
    .policies-integrity-card,
    .policies-governance-card,
    .policies-decision-card,
    .policies-corrections-card,
    .policies-timeline-copy {
        border-radius: 18px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .policies-reveal,
    .policies-reveal.is-visible,
    .policies-parallax-panel,
    .policies-parallax-layer,
    .policies-parallax-layer-deep,
    .policies-hover-lift,
    .policies-hover-lift:hover {
        opacity: 1;
        transform: none;
        transition: none;
        animation: none;
    }

    .policies-hero-panel::after {
        animation: none;
    }
}
`;

const PoliciesPage = () => {
    useHashScroll({
        section: {
            hero: 'policies-hero'
        }
    });

    useEffect(() => {
        document.title = 'Editorial and Ethics Policies | ResearchXplore';

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion) {
            document.querySelectorAll('[data-reveal]').forEach((node) => {
                node.classList.add('is-visible');
            });

            return undefined;
        }

        const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
        const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax-speed]'));

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.18,
                rootMargin: '0px 0px -10% 0px'
            }
        );

        revealNodes.forEach((node) => revealObserver.observe(node));

        let frameId = 0;

        const updateParallax = () => {
            parallaxNodes.forEach((node) => {
                const speed = Number(node.getAttribute('data-parallax-speed') || 0);
                const rect = node.getBoundingClientRect();
                const viewportCenter = window.innerHeight / 2;
                const elementCenter = rect.top + rect.height / 2;
                const distance = elementCenter - viewportCenter;
                const offset = distance * speed * -0.18;

                node.style.setProperty('--parallax-offset', `${offset.toFixed(2)}px`);
            });

            frameId = 0;
        };

        const requestParallaxUpdate = () => {
            if (!frameId) {
                frameId = window.requestAnimationFrame(updateParallax);
            }
        };

        requestParallaxUpdate();
        window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
        window.addEventListener('resize', requestParallaxUpdate);

        return () => {
            revealObserver.disconnect();
            window.removeEventListener('scroll', requestParallaxUpdate);
            window.removeEventListener('resize', requestParallaxUpdate);

            if (frameId) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, []);

    return (
        <div className="policies-page">
            <style>{policyStyles}</style>
            <Header />
            <main className="policies-main">
                <div className="policies-shell">
                    <PolicyHero highlights={policyHighlights} facts={policyFacts} />
                    <IntegrityMatrix signals={integritySignals} />
                    <ReviewFlow stages={reviewStages} decisions={decisionCards} />
                    <GovernanceRail
                        governanceCards={governanceCards}
                        correctionTracks={correctionTracks}
                    />
                    <div className="policies-footer-note">
                        ResearchXplore adheres to publication ethics standards defined by the
                        Committee on Publication Ethics (COPE), and policy updates may be revised
                        over time to reflect stronger editorial safeguards, workflow improvements,
                        or publication record requirements.
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PoliciesPage;
