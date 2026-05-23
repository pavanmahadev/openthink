import React, { useEffect, useRef, useState } from 'react';
import './PublishingAdvantage.css';

const comparisonSteps = [
    {
        phase: '01',
        eyebrow: 'Friction-first flow',
        title: 'The old start feels heavy.',
        description: 'Repeated steps and scattered guidance slow momentum early.',
        points: ['Fragmented guidance', 'Repeat actions', 'Momentum stalls'],
        tone: 'mess',
        status: 'Clarity feels distant'
    },
    {
        phase: '02',
        eyebrow: 'Slow-moving middle',
        title: 'Progress becomes hard to read.',
        description: 'Updates arrive late and the flow starts to feel disconnected.',
        points: ['Delayed signals', 'Hidden progress', 'Energy drops'],
        tone: 'delay',
        status: 'Waiting leads the experience'
    },
    {
        phase: '03',
        eyebrow: 'OpenThink rhythm',
        title: 'OpenThink makes the flow visible.',
        description: 'Each stage stays clear, current, and easy to follow.',
        points: ['Live visibility', 'Confident checkpoints', 'Guided next steps'],
        tone: 'track',
        status: 'Momentum stays visible'
    },
    {
        phase: '04',
        eyebrow: 'Stronger outcome',
        title: 'Publishing feels smooth and ready.',
        description: 'Less friction leads to faster movement and clearer release.',
        points: ['Faster release path', 'Clear status at a glance', 'Ready to go live'],
        tone: 'clear',
        status: 'Built to publish with confidence'
    }
];

const summarySignals = ['Sharper submission', 'Visible momentum', 'Stronger publishing flow'];

const toneLabels = {
    mess: 'Friction',
    delay: 'Slowdown',
    track: 'Flow',
    clear: 'Confidence'
};

const headlinePhrases = [
    { text: 'less friction.', color: '#ff2b00' },
    { text: 'more clarity.', color: '#ffac00' },
    { text: 'faster flow.', color: '#00c5cc' },
    { text: 'better momentum.', color: '#00417c' }
];

const PublishingAdvantage = () => {
    const sectionRef = useRef(null);
    const [activeStep, setActiveStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const [showBoard, setShowBoard] = useState(() => {
        if (typeof window === 'undefined') {
            return true;
        }

        return window.innerWidth > 768;
    });

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) {
                return;
            }

            const rect = sectionRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight || 1;
            const total = Math.max(rect.height - viewportHeight, 1);
            const nextProgress = Math.min(Math.max(-rect.top / total, 0), 1);

            setProgress(nextProgress);
        };

        let ticking = false;

        const onScroll = () => {
            if (ticking) {
                return;
            }

            ticking = true;
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
        };

        handleScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', handleScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setActiveStep((current) => (current + 1) % comparisonSteps.length);
        }, 4800);

        return () => window.clearInterval(intervalId);
    }, []);

    useEffect(() => {
        const updateBoardVisibility = () => {
            setShowBoard(window.innerWidth > 768);
        };

        updateBoardVisibility();
        window.addEventListener('resize', updateBoardVisibility);

        return () => {
            window.removeEventListener('resize', updateBoardVisibility);
        };
    }, []);

    const currentStep = comparisonSteps[activeStep];
    const currentHeadline = headlinePhrases[activeStep];
    const activePercent = ((activeStep + 1) / comparisonSteps.length) * 100;

    return (
        <section
            ref={sectionRef}
            id="publishing-advantage"
            className="publishing-advantage"
            style={{ '--scroll-progress': progress.toFixed(3) }}
        >
            <div className="advantage-intro" data-reveal="zoom">
                <h2 className="advantage-title">
                    Publishing with
                    <span
                        className="title-rotator"
                        aria-label={currentHeadline.text}
                        style={{ color: currentHeadline.color }}
                    >
                        <span key={currentHeadline.text}>{currentHeadline.text}</span>
                    </span>
                </h2>
                <p className="advantage-description">
                    OpenThink replaces drag and doubt with a publishing flow that stays clear from start to release.
                </p>
                <div className="advantage-signals">
                    {summarySignals.map((signal) => (
                        <span key={signal}>{signal}</span>
                    ))}
                </div>
                <div className="advantage-scroll">
                    <div className="scroll-carousel-shell">
                        <div
                            className="scroll-carousel-track"
                            style={{ transform: `translateX(-${activeStep * 100}%)` }}
                        >
                            {comparisonSteps.map((step, index) => (
                                <article
                                    key={step.phase}
                                    className={`scroll-card tone-${step.tone} ${index === activeStep ? 'is-active' : ''}`}
                                >
                                    <div className="scroll-card-top">
                                        <span className="scroll-phase">{step.phase}</span>
                                        <span className="scroll-eyebrow">{step.eyebrow}</span>
                                    </div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>

                                    <div className="scroll-points">
                                        {step.points.map((point) => (
                                            <span key={point}>{point}</span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                    <div className="scroll-carousel-nav" aria-hidden="true">
                        {comparisonSteps.map((step, index) => (
                            <span
                                key={step.phase}
                                className={`carousel-dot ${index === activeStep ? 'is-active' : ''}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {showBoard && (
                <div className="advantage-shell">
                    <div className="advantage-sticky">
                        <div className={`advantage-board tone-${currentStep.tone}`}>
                            <div className="board-topline">
                                <span className="board-chip">{currentStep.eyebrow}</span>
                                <span className="board-status-pill">{currentStep.status}</span>
                            </div>

                            <div className="board-stage">
                                <div className="board-ambient ambient-one"></div>
                                <div className="board-ambient ambient-two"></div>

                                <div className="signal-window board-summary">
                                    <span className="signal-window-tag">{toneLabels[currentStep.tone]} mode</span>
                                    <h3>{currentStep.title}</h3>
                                    <p>{currentStep.description}</p>

                                    <div className="board-summary-points">
                                        {currentStep.points.map((point) => (
                                            <span key={point}>{point}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="board-ladder board-ladder-simple" aria-label="Publishing progress stages">
                                    <div
                                        className="ladder-progress"
                                        style={{ '--active-percent': `${activePercent}%` }}
                                    ></div>
                                    {comparisonSteps.map((step, index) => {
                                        const stepState =
                                            index < activeStep ? 'is-complete' : index === activeStep ? 'is-active' : '';

                                        return (
                                            <article key={step.phase} className={`ladder-step ${stepState}`}>
                                                <div className="ladder-marker">
                                                    <span className="ladder-node"></span>
                                                    {index < comparisonSteps.length - 1 && <span className="ladder-rail"></span>}
                                                </div>
                                                <div className="ladder-copy">
                                                    <span className="ladder-phase">{step.phase}</span>
                                                    <strong>{step.eyebrow}</strong>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="board-meter">
                                <div className="meter-track">
                                    <span className="meter-fill" style={{ width: `${activePercent}%` }}></span>
                                </div>
                                <div className="meter-labels">
                                    {comparisonSteps.map((step, index) => (
                                        <span key={step.phase} className={index === activeStep ? 'is-active' : ''}>
                                            {step.phase}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PublishingAdvantage;
