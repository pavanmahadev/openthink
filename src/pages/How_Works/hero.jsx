import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import Flow from './flow';
import { useHashScroll } from '../../utils/hashScroll';
import { withHeroSection } from '../../utils/routes';
import './hero.css';

const workflowSteps = [
    {
        number: '01',
        title: 'Prepare the submission',
        description: 'Upload the manuscript, author details, and metadata in one focused handoff.'
    },
    {
        number: '02',
        title: 'Pass the first screening',
        description: 'Quality, originality, and fit are checked before the paper moves deeper into review.'
    },
    {
        number: '03',
        title: 'Move toward publication',
        description: 'Accepted papers continue through editorial review, final approval, and online release.'
    }
];

const summaryCards = [
    {
        value: '01',
        title: 'Single clear entry',
        description: 'Authors start with one guided submission flow instead of scattered steps.'
    },
    {
        value: '02',
        title: 'Transparent checkpoints',
        description: 'Screening, review, and decisions are presented in a readable sequence.'
    },
    {
        value: '03',
        title: 'Calmer finish',
        description: 'From revision requests to publication, the path stays visible and easier to trust.'
    }
];

const focusMetrics = [
    { value: '8', label: 'Process stages' },
    { value: '2', label: 'Decision lanes' },
    { value: '1', label: 'Clear workflow' }
];

const HowWorksPage = () => {
    useHashScroll({
        section: {
            hero: 'how-works-hero'
        }
    });

    return (
        <div className="how-works-page">
            <Header />
            <main className="how-works-main">
                <section className="how-works-hero" id="how-works-hero">
                    <div className="how-works-hero-inner">
                        <div className="how-works-copy">
                            <div className="how-works-eyebrow">
                                <span className="how-works-eyebrow-dot"></span>
                                How It Works
                            </div>

                            <h1 className="how-works-title">
                                <span className="how-works-title-line">See exactly how a paper</span>
                                <br />
                                <span className="how-works-title-line how-works-title-accent">moves from submission</span>
                                <br />
                                <span className="how-works-title-line how-works-title-pop">to publication.</span>
                            </h1>

                            <p className="how-works-subtitle">
                                ResearchXplore turns the publishing journey into a visible system. Authors can
                                understand what happens first, where editorial checks happen, and how accepted
                                work progresses toward final release.
                            </p>

                            <div className="how-works-pill-row">
                                <span className="how-works-pill">Submission intake</span>
                                <span className="how-works-pill">Editorial screening</span>
                                <span className="how-works-pill">Publication outcome</span>
                            </div>

                            <div className="how-works-actions">
                                <a href={withHeroSection('#/submit-paper')} className="btn-primary btn-large how-works-cta-primary">
                                    Submit Your Paper
                                </a>
                                <a href={withHeroSection('#/')} className="btn-secondary btn-large how-works-cta-secondary">
                                    Back to Home
                                </a>
                            </div>

                            <div className="how-works-note">
                                <span>Clean intake</span>
                                <span>Visible review path</span>
                                <span>Clear final outcome</span>
                            </div>

                            <div className="how-works-metrics">
                                {focusMetrics.map((metric) => (
                                    <div key={metric.label} className="how-works-metric">
                                        <strong>{metric.value}</strong>
                                        <span>{metric.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="how-works-visual" aria-hidden="true">
                            <div className="how-works-stage">
                                <div className="how-works-stage-panel">
                                    <div className="how-works-stage-head">
                                        <span className="flow-chip">Publishing lifecycle</span>
                                        <span className="how-works-stage-status">Transparent workflow</span>
                                    </div>

                                    <div className="how-works-stage-rail">
                                        <span className="how-works-stage-line"></span>
                                        {workflowSteps.map((step) => (
                                            <article key={step.number} className="how-works-step">
                                                <div className="how-works-step-node">
                                                    <span className="how-works-step-number">{step.number}</span>
                                                </div>
                                                <div className="how-works-step-copy">
                                                    <strong>{step.title}</strong>
                                                    <p>{step.description}</p>
                                                </div>
                                            </article>
                                        ))}
                                    </div>

                                    <div className="how-works-stage-footer">
                                        <div className="how-works-stage-badge">Desk check</div>
                                        <div className="how-works-stage-badge">Board review</div>
                                        <div className="how-works-stage-badge">Online publication</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="how-works-overview-strip" aria-label="Workflow overview">
                    <div className="how-works-overview-inner">
                        <div className="how-works-summary">
                            {summaryCards.map((card) => (
                                <article key={card.title} className="how-works-summary-card">
                                    <em>{card.value}</em>
                                    <strong>{card.title}</strong>
                                    <span>{card.description}</span>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
                <Flow />
            </main>
            <Footer />
        </div>
    );
};

export default HowWorksPage;
