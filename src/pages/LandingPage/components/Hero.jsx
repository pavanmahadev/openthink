import React from 'react';
import { withHeroSection } from '../../../utils/routes';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home-hero">
            <div className="hero-backdrop hero-backdrop-grid"></div>
            <div className="hero-backdrop hero-backdrop-glow"></div>
            <div className="hero-backdrop hero-backdrop-noise"></div>
            <div className="hero-wave-system" aria-hidden="true">
                <svg className="hero-wave-svg" viewBox="0 0 1200 520" preserveAspectRatio="none">
                    <path
                        className="wave-path wave-cyan"
                        d="M720 360 C 800 334, 870 390, 950 364 S 1090 324, 1180 354"
                    />
                    <path
                        className="wave-path wave-red"
                        d="M700 388 C 790 356, 862 416, 946 390 S 1092 346, 1200 382"
                    />
                    <path
                        className="wave-path wave-blue"
                        d="M680 418 C 776 382, 854 448, 944 420 S 1098 376, 1220 414"
                    />
                    <path
                        className="wave-path wave-gold"
                        d="M664 448 C 770 410, 852 480, 950 450 S 1110 404, 1242 444"
                    />
                    <path
                        className="wave-path wave-cyan wave-thin"
                        d="M748 332 C 824 308, 886 360, 960 338 S 1098 302, 1172 332"
                    />
                    <path
                        className="wave-path wave-blue wave-thin"
                        d="M740 476 C 834 444, 908 498, 994 474 S 1132 436, 1234 470"
                    />
                </svg>
            </div>
            <div className="hero-floating-ribbon ribbon-top" aria-hidden="true"></div>
            <div className="hero-floating-ribbon ribbon-bottom" aria-hidden="true"></div>
            <div className="hero-content" data-reveal="left">
                <div className="hero-eyebrow">
                    <span className="eyebrow-dot"></span>
                    Make submission day look easy
                </div>
                <h1 className="hero-title">
                    <span className="title-dark">Write smart.</span>
                    <span className="title-blue">Submit smooth.</span>
                    <span className="title-cyan">Stay unbothered.</span>
                </h1>
                <p className="hero-subtitle">
                    ResearchXplore keeps your paper polished, your workflow clean, and your final upload stress low, so you can go from last edit to landed submission without the usual mess.
                </p>
                <div className="hero-info-row">
                    <div className="hero-highlights">
                        <span>Clean paper flow</span>
                        <span>Deadline calm</span>
                        <span>Journal-ready finish</span>
                    </div>
                    <div className="hero-proof-card">
                        <strong>Less stress</strong>
                        <span>more send-it energy</span>
                    </div>
                </div>
                <div className="hero-cta">
                    <a href={withHeroSection('#/submit-paper')} className="btn-primary btn-large">Submit Your Paper</a>
                    <a href={withHeroSection('#/how-works')} className="btn-secondary btn-large">See How It Works</a>
                </div>
                <div className="metrics-strip">
                    <div className="metric-inline">
                        <strong>Sharp drafts</strong>
                        <span>clean enough to send</span>
                    </div>
                    <div className="metric-inline">
                        <strong>Smooth uploads</strong>
                        <span>from final edit to submit</span>
                    </div>
                    <div className="metric-inline">
                        <strong>Calm finish</strong>
                        <span>when the deadline hits</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
