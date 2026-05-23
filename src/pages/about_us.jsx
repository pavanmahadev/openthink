import React, { useEffect, useRef, useState } from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import logo from '../assets/logo.png';
import CTA from './LandingPage/components/CTA';
import { useHashScroll } from '../utils/hashScroll';
import { withHeroSection } from '../utils/routes';

const principles = [
    {
        id: '01',
        title: 'Mission',
        text: 'Build an open-access publishing experience that is free to read, affordable to publish, and credible enough to earn the trust of serious researchers.',
        color: 'cyan'
    },
    {
        id: '02',
        title: 'Vision',
        text: 'Create a research platform where geography, budget, or institutional access no longer decide who gets to publish or discover meaningful work.',
        color: 'red'
    },
    {
        id: '03',
        title: 'Values',
        text: 'Clarity over noise. Rigor over shortcuts. Access over gatekeeping. Respect for authors, reviewers, and the work they contribute.',
        color: 'blue'
    }
];

const signals = [
    { value: '100%', label: 'Open access reading', color: 'cyan' },
    { value: 'Low Cost', label: 'Affordable publishing', color: 'red' },
    { value: 'Strict', label: 'Peer review standards', color: 'blue' },
    { value: 'Global', label: 'Scholar reach', color: 'yellow' }
];

const story = [
    {
        step: 'Start',
        title: 'We saw good research get blocked twice',
        text: 'Readers were locked out by expensive access, and early-career authors were priced out of publishing. That gap is what pushed us to build.'
    },
    {
        step: 'Build',
        title: 'We made the platform we wished existed',
        text: 'The goal was simple: cleaner workflows, stronger editorial discipline, lower friction, and a publishing system that feels made for the modern web.'
    },
    {
        step: 'Grow',
        title: 'We are shaping a trusted open journal ecosystem',
        text: 'ResearchXplore is growing as a platform for discoverable, transparent, and future-ready scholarship with India at its roots and a global outlook.'
    }
];

const team = [
    {
        name: 'Reddy',
        role: 'Co-Founder & Editor-in-Chief',
        bio: 'Leads content quality, editorial standards, and compliance across the platform with a strong focus on accessible academic publishing.',
        color: 'cyan'
    },
    {
        name: 'Friend',
        role: 'Co-Founder & CTO',
        bio: 'Owns backend architecture, APIs, and platform scalability so the publishing stack remains fast, reliable, and ready to grow.',
        color: 'red'
    },
    {
        name: 'Pavan',
        role: 'Co-Founder & Creative Director',
        bio: 'Shapes the visual language, product feel, and brand identity that make the platform clear, modern, and memorable.',
        color: 'blue'
    },
    {
        name: 'Krishna',
        role: 'Co-Founder & Frontend Lead',
        bio: 'Builds the interface layer, keeping the experience responsive, consistent, and smooth across devices and workflows.',
        color: 'yellow'
    }
];

const editorial = [
    'Peer review is conducted by recognized experts across disciplines.',
    'Editorial board members are verified academics and specialists.',
    'Board details will be published as recruitment and onboarding are completed.'
];

const minimalStyles = `
.about-minimal,
.about-minimal button,
.about-minimal input,
.about-minimal textarea,
.about-minimal select {
    font-family: var(--font-classic);
}

.about-minimal {
    --about-cyan: #00c5cc;
    --about-red: #ff2b00;
    --about-blue: #00417c;
    --about-yellow: #ffac00;
    --about-ink: #0f1720;
    --about-muted: #586574;
    --about-line: #d9e2ea;
    --about-surface: #ffffff;
    --about-surface-soft: #f6f8fb;
    background:
        linear-gradient(180deg, rgba(18, 75, 133, 0.04) 0%, rgba(255, 255, 255, 0) 16%),
        #ffffff;
    color: var(--about-ink);
    overflow-x: hidden;
}

.about-minimal-main {
    padding-top: var(--header-height);
}

.about-shell {
    width: min(1180px, calc(100% - 2rem));
    margin: 0 auto;
}

.about-section {
    padding: 4.75rem 0;
}

.about-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.5rem 0.85rem;
    border: 1px solid var(--about-line);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.82);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--about-muted);
}

.about-kicker::before {
    content: '';
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 999px;
    background: linear-gradient(135deg, var(--about-cyan), var(--about-red));
}

.about-hero {
    min-height: calc(100vh - var(--header-height));
    display: flex;
    align-items: center;
    padding: 1.25rem 0 0.75rem;
}

.about-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
    gap: 2rem;
    align-items: center;
}

.about-hero-copy {
    display: grid;
    justify-items: start;
    align-content: center;
    gap: 0.9rem;
}

.about-title {
    max-width: none;
    margin: 0.3rem 0 0;
    font-size: clamp(2.8rem, 7vw, 5.2rem);
    line-height: 0.9;
    letter-spacing: -0.08em;
    font-weight: 800;
    white-space: nowrap;
}

.about-title .accent-cyan { color: var(--about-cyan); }
.about-title .accent-red { color: var(--about-red); }
.about-title .accent-blue { color: var(--about-blue); }

.about-lead {
    max-width: 640px;
    font-size: 1rem;
    line-height: 1.72;
    color: var(--about-muted);
}

.about-hero-note {
    max-width: 520px;
    margin-top: 0;
    padding-left: 1rem;
    border-left: 3px solid var(--about-yellow);
    color: #2b3743;
    line-height: 1.65;
    font-size: 0.96rem;
}

.about-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    margin-top: 0.35rem;
}

.about-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0.85rem 1.35rem;
    border-radius: 14px;
    border: 1px solid var(--about-line);
    text-decoration: none;
    font-size: 0.92rem;
    font-weight: 800;
    letter-spacing: 0.03em;
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.about-button:hover {
    transform: translateY(-2px);
}

.about-button-primary {
    background: var(--about-ink);
    border-color: var(--about-ink);
    color: #ffffff;
    box-shadow: 0 18px 32px rgba(15, 23, 32, 0.1);
}

.about-button-secondary {
    background: #ffffff;
    color: var(--about-ink);
}

.about-button-secondary:hover {
    border-color: rgba(18, 75, 133, 0.28);
}

.about-mark {
    position: relative;
    min-height: 560px;
    display: grid;
    place-items: center;
    align-self: stretch;
}

.about-mark-frame {
    position: relative;
    width: min(540px, 100%);
    aspect-ratio: 1;
    transform:
        translateY(calc(var(--hero-progress, 0) * 10px))
        scale(calc(0.94 + var(--hero-progress, 0) * 0.14));
    transition: transform 0.16s linear;
    margin: 0 auto;
}

.about-mark-frame::before,
.about-mark-frame::after {
    content: '';
    position: absolute;
    border-radius: 999px;
    pointer-events: none;
}

.about-mark-frame::before {
    width: 180px;
    height: 180px;
    top: 8%;
    right: 6%;
    background: radial-gradient(circle, rgba(255, 178, 15, 0.12), transparent 72%);
}

.about-mark-frame::after {
    width: 200px;
    height: 200px;
    bottom: 8%;
    left: 6%;
    background: radial-gradient(circle, rgba(22, 188, 199, 0.1), transparent 72%);
}

.hero-orbit-shell,
.hero-orbit-ring,
.hero-orbit-track,
.hero-orbit-node,
.hero-orbit-center {
    position: absolute;
    transition: transform 0.16s linear, opacity 0.16s linear, box-shadow 0.16s linear;
}

.hero-orbit-shell {
    inset: 6%;
    border-radius: 999px;
    transform:
        translateY(calc(var(--hero-progress, 0) * 10px))
        scale(calc(0.86 + var(--hero-progress, 0) * 0.22));
}

.hero-orbit-ring {
    inset: 0;
    border-radius: 999px;
    border: 1.5px solid rgba(15, 23, 32, 0.12);
}

.hero-orbit-ring::before {
    content: '';
    position: absolute;
    inset: 8%;
    border-radius: 999px;
    border: 1px dashed rgba(18, 75, 133, 0.12);
}

.hero-orbit-track {
    inset: 0;
    border-radius: 999px;
    animation: orbitSpin 18s linear infinite;
}

.hero-orbit-center {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 186px;
    height: 186px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(15, 23, 32, 0.06);
    display: grid;
    place-items: center;
    transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
    cursor: default;
}

.hero-orbit-center img {
    width: 142px;
    height: auto;
    display: block;
}

.hero-orbit-center:hover {
    transform: translate(-50%, -50%) scale(1.04);
    box-shadow: 0 18px 36px rgba(18, 75, 133, 0.08);
    border-color: rgba(18, 75, 133, 0.14);
}

.hero-orbit-node {
    display: grid;
    place-items: center;
    width: 114px;
    height: 114px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(15, 23, 32, 0.06);
    box-shadow: 0 10px 22px rgba(15, 23, 32, 0.05);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: none;
    color: var(--node-color);
    text-align: center;
    padding: 0.95rem;
    translate: -50% -50%;
    animation: orbitSpinReverse 18s linear infinite;
}

.hero-orbit-node::before {
    content: '';
    position: absolute;
    inset: 0.7rem;
    border-radius: 999px;
    background: var(--node-soft);
    z-index: 0;
}

.hero-orbit-node span {
    display: inline-block;
    position: relative;
    z-index: 1;
    line-height: 1.2;
}

.hero-orbit-node.node-top {
    top: 0;
    left: 50%;
}

.hero-orbit-node.node-right {
    top: 50%;
    left: 100%;
}

.hero-orbit-node.node-bottom {
    top: 100%;
    left: 50%;
}

.hero-orbit-node.node-left {
    top: 50%;
    left: 0;
}

@keyframes orbitSpin {
    from {
        transform: rotate(8deg);
    }

    to {
        transform: rotate(-352deg);
    }
}

@keyframes orbitSpinReverse {
    from {
        transform: rotate(-8deg);
    }

    to {
        transform: rotate(352deg);
    }
}

.mark-block {
    position: absolute;
}

.about-band {
    padding-top: 1rem;
}

.about-band-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border-top: 1px solid var(--about-line);
    border-bottom: 1px solid var(--about-line);
}

.band-item {
    padding: 1.35rem 1rem;
    display: grid;
    gap: 0.2rem;
    text-align: center;
    position: relative;
}

.band-item + .band-item {
    border-left: 1px solid var(--about-line);
}

.band-item::before {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 3px;
    background: var(--band-color);
}

.band-item strong {
    font-size: 1.3rem;
    letter-spacing: -0.05em;
}

.band-item span {
    color: var(--about-muted);
    font-size: 0.92rem;
}

.about-heading-row {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 1rem;
    margin-bottom: 2rem;
}

.about-heading-row > *:first-child,
.about-story-grid > *,
.about-ethics-title,
.about-ethics-intro,
.about-closing {
    justify-self: start;
}

.about-heading-row h2,
.about-story-title,
.about-ethics-title,
.about-closing h2 {
    font-size: clamp(2rem, 5vw, 3.4rem);
    line-height: 1;
    letter-spacing: -0.06em;
    font-weight: 800;
}

.about-heading-row p,
.about-story-intro,
.about-ethics-intro,
.about-closing p {
    max-width: 620px;
    color: var(--about-muted);
    line-height: 1.8;
}

.about-principles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    align-items: stretch;
}

.principle-card {
    background: var(--about-surface);
    border: 1px solid var(--about-line);
    border-radius: 24px;
    padding: 1.6rem;
    min-height: 280px;
    display: grid;
    align-content: start;
    gap: 1rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.principle-card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 4px;
    background: var(--card-color);
}

.principle-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 18px 34px rgba(15, 23, 32, 0.08);
    border-color: rgba(15, 23, 32, 0.12);
}

.principle-id {
    display: inline-flex;
    width: fit-content;
    padding: 0.35rem 0.6rem;
    border-radius: 999px;
    background: var(--card-soft);
    color: var(--card-color);
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    transition: transform 0.22s ease, background 0.22s ease;
}

.principle-card:hover .principle-id {
    transform: translateX(6px);
}

.principle-card h3 {
    font-size: 1.5rem;
    letter-spacing: -0.04em;
    transition: color 0.22s ease;
}

.principle-card:hover h3 {
    color: var(--card-color);
}

.principle-card p {
    color: var(--about-muted);
    line-height: 1.82;
}

.about-story {
    background: var(--about-surface-soft);
    border-top: 1px solid rgba(18, 75, 133, 0.06);
    border-bottom: 1px solid rgba(18, 75, 133, 0.06);
}

.about-story-grid {
    display: grid;
    grid-template-columns: minmax(220px, 0.62fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: start;
}

.story-rail {
    padding-top: 0.35rem;
}

.story-rail-line {
    width: 100%;
    height: 14px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--about-cyan), var(--about-red), var(--about-blue), var(--about-yellow));
    opacity: 0.95;
}

.story-rail-note {
    margin-top: 1rem;
    font-size: 0.95rem;
    color: var(--about-muted);
    line-height: 1.8;
}

.story-list {
    display: grid;
    gap: 1rem;
    align-content: start;
}

.story-card {
    background: #ffffff;
    border: 1px solid var(--about-line);
    border-radius: 22px;
    padding: 1.5rem;
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 1rem;
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
    overflow: hidden;
    position: relative;
}

.story-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(22, 188, 199, 0.08), rgba(255, 75, 23, 0.08), rgba(18, 75, 133, 0.06));
    opacity: 0;
    transition: opacity 0.24s ease;
    pointer-events: none;
}

.story-card:hover {
    transform: translateX(10px);
    border-color: rgba(18, 75, 133, 0.16);
    box-shadow: 0 20px 36px rgba(15, 23, 32, 0.07);
}

.story-card:hover::before {
    opacity: 1;
}

.story-step {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 88px;
    border-radius: 20px;
    background: var(--about-ink);
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    transition: transform 0.24s ease, border-radius 0.24s ease, background 0.24s ease;
    position: relative;
    z-index: 1;
}

.story-card:hover .story-step {
    transform: rotate(-6deg) scale(1.04);
    border-radius: 28px;
    background: linear-gradient(135deg, var(--about-cyan), var(--about-blue));
}

.story-copy h3 {
    font-size: 1.35rem;
    letter-spacing: -0.04em;
    transition: transform 0.24s ease, color 0.24s ease;
}

.story-copy p {
    margin-top: 0.55rem;
    color: var(--about-muted);
    line-height: 1.8;
    transition: transform 0.24s ease;
    position: relative;
    z-index: 1;
}

.story-card:hover .story-copy h3 {
    transform: translateX(6px);
    color: var(--about-blue);
}

.story-card:hover .story-copy p {
    transform: translateX(6px);
}

.about-ethics-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: 1rem;
    margin-top: 2rem;
    align-items: stretch;
}

.ethics-card,
.board-card,
.about-closing {
    border: 1px solid var(--about-line);
    border-radius: 28px;
    background: #ffffff;
}

.ethics-card,
.board-card {
    padding: 1.75rem;
}

.ethics-card {
    background:
        linear-gradient(135deg, rgba(22, 188, 199, 0.08), rgba(255, 255, 255, 0) 52%),
        #ffffff;
}

.board-card {
    background:
        linear-gradient(135deg, rgba(255, 75, 23, 0.08), rgba(255, 255, 255, 0) 52%),
        #ffffff;
}

.ethics-card h3,
.board-card h3 {
    font-size: 1.5rem;
    letter-spacing: -0.04em;
}

.ethics-card p,
.board-card li {
    margin-top: 0.9rem;
    color: var(--about-muted);
    line-height: 1.82;
}

.board-card ul {
    padding-left: 1.15rem;
}

.about-closing {
    padding: 2.25rem;
    display: grid;
    gap: 1rem;
    background:
        linear-gradient(135deg, rgba(18, 75, 133, 0.05), rgba(255, 255, 255, 0) 56%),
        #ffffff;
}

.about-section .about-shell > h2,
.about-section .about-shell > p {
    text-align: left;
}

[data-reveal] {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s ease, transform 0.7s ease;
}

[data-reveal].revealed {
    opacity: 1;
    transform: translateY(0);
}

@media (max-width: 1040px) {
    .about-hero-grid,
    .about-story-grid,
    .about-ethics-grid {
        grid-template-columns: 1fr;
    }

    .about-principles,
    .about-band-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 760px) {
    .about-shell {
        width: min(100%, calc(100% - 1.25rem));
    }

    .about-section,
    .about-hero {
        padding: 3rem 0;
    }

    .about-hero {
        min-height: auto;
        align-items: stretch;
    }

    .about-hero-grid {
        gap: 1.5rem;
    }

    .about-hero-copy {
        gap: 0.75rem;
    }

    .about-kicker {
        padding: 0.42rem 0.72rem;
        font-size: 0.68rem;
        letter-spacing: 0.12em;
    }

    .about-title {
        white-space: normal;
        font-size: clamp(2.2rem, 13vw, 3.45rem);
        line-height: 0.95;
    }

    .about-lead,
    .about-hero-note {
        max-width: none;
        font-size: 0.92rem;
        line-height: 1.62;
    }

    .about-actions {
        width: 100%;
        gap: 0.7rem;
    }

    .about-button {
        width: 100%;
        min-height: 50px;
        padding: 0.82rem 1rem;
        text-align: center;
    }

    .about-principles,
    .about-band-grid,
    .about-ethics-grid {
        grid-template-columns: 1fr;
    }

    .band-item + .band-item {
        border-left: 0;
        border-top: 1px solid var(--about-line);
    }

    .about-mark {
        min-height: 340px;
    }

    .about-mark-frame {
        width: min(100%, 320px);
    }

    .story-card {
        grid-template-columns: 1fr;
        gap: 0.9rem;
        padding: 1rem;
    }

    .story-step {
        min-height: 56px;
    }

    .about-heading-row {
        align-items: start;
        flex-direction: column;
        gap: 0.7rem;
    }

    .about-heading-row h2,
    .about-story-title,
    .about-ethics-title,
    .about-closing h2 {
        font-size: clamp(1.7rem, 8vw, 2.25rem);
        line-height: 1;
    }

    .about-heading-row p,
    .about-story-intro,
    .about-ethics-intro,
    .about-closing p,
    .principle-card p,
    .story-copy p,
    .board-card li {
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .about-principles {
        gap: 0.9rem;
    }

    .principle-card {
        min-height: 0;
        padding: 1.2rem;
    }

    .about-band-grid {
        gap: 0;
    }

    .band-item {
        padding: 1.05rem 0.15rem;
    }

    .band-value {
        font-size: 1.5rem;
    }

    .about-story-grid,
    .about-ethics-grid {
        gap: 1rem;
    }

    .board-card {
        padding: 1.1rem;
    }

    .about-closing {
        padding: 1.25rem;
    }

    .hero-orbit-shell {
        inset: 6%;
    }

    .hero-orbit-track {
        inset: 0;
    }

    .hero-orbit-center {
        width: 138px;
        height: 138px;
    }

    .hero-orbit-center img {
        width: 100px;
    }

    .hero-orbit-node {
        width: 84px;
        height: 84px;
        font-size: 0.6rem;
        padding: 0.6rem;
    }

}

@media (max-width: 520px) {
    .about-shell {
        width: min(100%, calc(100% - 0.9rem));
    }

    .about-section,
    .about-hero {
        padding: 2.35rem 0;
    }

    .about-title {
        font-size: clamp(2rem, 12vw, 2.9rem);
    }

    .about-lead,
    .about-hero-note {
        font-size: 0.86rem;
    }

    .about-mark {
        min-height: 290px;
    }

    .about-mark-frame {
        width: min(100%, 270px);
    }

    .hero-orbit-center {
        width: 104px;
        height: 104px;
    }

    .hero-orbit-center img {
        width: 74px;
    }

    .hero-orbit-node {
        width: 62px;
        height: 62px;
        font-size: 0.5rem;
        padding: 0.35rem;
    }

    .principle-card,
    .story-card,
    .board-card,
    .about-closing {
        padding: 0.95rem;
    }

    .band-value {
        font-size: 1.35rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    [data-reveal],
    [data-reveal].revealed,
    .about-button {
        transition: none !important;
        transform: none !important;
    }

    .hero-orbit-track,
    .hero-orbit-node {
        animation: none !important;
    }
}
`;

const colorMap = {
    cyan: {
        color: '#00c5cc',
        soft: 'rgba(0, 197, 204, 0.12)'
    },
    red: {
        color: '#ff2b00',
        soft: 'rgba(255, 43, 0, 0.12)'
    },
    blue: {
        color: '#00417c',
        soft: 'rgba(0, 65, 124, 0.12)'
    },
    yellow: {
        color: '#ffac00',
        soft: 'rgba(255, 172, 0, 0.16)'
    }
};

const AboutUsPage = () => {
    const mainRef = useRef(null);
    const heroRef = useRef(null);
    const [heroProgress, setHeroProgress] = useState(0);
    const [pageProgress, setPageProgress] = useState(0);

    useHashScroll({
        section: {
            hero: 'about-hero'
        }
    });

    useEffect(() => {
        document.title = 'About Us | ResearchXplore';
    }, []);

    useEffect(() => {
        if (!mainRef.current) {
            return undefined;
        }

        const revealElements = mainRef.current.querySelectorAll('[data-reveal]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.14,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        revealElements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const updateHeroProgress = () => {
            if (!heroRef.current) {
                return;
            }

            const rect = heroRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight || 1;
            const start = viewportHeight * 0.88;
            const end = -rect.height * 0.2;
            const total = start - end || 1;
            const nextProgress = (start - rect.top) / total;
            const clamped = Math.max(0, Math.min(1, nextProgress));
            const scrollTop = window.scrollY || window.pageYOffset || 0;
            const docHeight = Math.max(document.body.scrollHeight - window.innerHeight, 1);
            const nextPageProgress = Math.min(Math.max(scrollTop / docHeight, 0), 1);

            setHeroProgress(clamped);
            setPageProgress(nextPageProgress);
        };

        updateHeroProgress();
        window.addEventListener('scroll', updateHeroProgress, { passive: true });
        window.addEventListener('resize', updateHeroProgress);

        return () => {
            window.removeEventListener('scroll', updateHeroProgress);
            window.removeEventListener('resize', updateHeroProgress);
        };
    }, []);

    return (
        <div
            className="about-minimal"
            ref={mainRef}
            style={{ '--hero-progress': heroProgress, '--page-progress': pageProgress }}
        >
            <style>{minimalStyles}</style>
            <Header />

            <main className="about-minimal-main">
                <section className="about-hero" ref={heroRef} id="about-hero">
                    <div className="about-shell">
                        <div className="about-hero-grid">
                            <div className="about-hero-copy" data-reveal>
                                <span className="about-kicker">About ResearchXplore</span>
                                <h1 className="about-title">
                                    An <span className="accent-cyan">open</span> journal
                                    <br />
                                    built with <span className="accent-red">clarity</span>
                                    <br />
                                    and <span className="accent-blue">rigor</span>.
                                </h1>
                                <p className="about-lead">
                                    ResearchXplore is OpenThink&apos;s publishing platform for researchers who want
                                    academic work to feel more accessible, more credible, and less burdened by the
                                    friction that defines traditional publishing.
                                </p>
                                <p className="about-hero-note">
                                    The design direction of this page mirrors the logo itself: one clean white field,
                                    four accent colors, and every section working like a clear signal instead of visual noise.
                                </p>
                                <div className="about-actions">
                                    <a className="about-button about-button-primary" href={withHeroSection('#/submit-paper')}>
                                        Start Publishing
                                    </a>
                                    <a className="about-button about-button-secondary" href="#paper-status">
                                        Review Standards
                                    </a>
                                </div>
                            </div>

                            <div className="about-mark" data-reveal aria-hidden="true">
                                <div className="about-mark-frame">
                                    <div className="hero-orbit-shell">
                                        <div className="hero-orbit-ring"></div>
                                        <div className="hero-orbit-track">
                                            <div
                                                className="hero-orbit-node node-top"
                                                style={{ '--node-color': colorMap.cyan.color, '--node-soft': colorMap.cyan.soft }}
                                            >
                                                <span>Open Access</span>
                                            </div>
                                            <div
                                                className="hero-orbit-node node-right"
                                                style={{ '--node-color': colorMap.red.color, '--node-soft': colorMap.red.soft }}
                                            >
                                                <span>Peer Review</span>
                                            </div>
                                            <div
                                                className="hero-orbit-node node-bottom"
                                                style={{ '--node-color': colorMap.blue.color, '--node-soft': colorMap.blue.soft }}
                                            >
                                                <span>Digital First</span>
                                            </div>
                                            <div
                                                className="hero-orbit-node node-left"
                                                style={{ '--node-color': colorMap.yellow.color, '--node-soft': colorMap.yellow.soft }}
                                            >
                                                <span>Global Reach</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mark-gridline horizontal"></div>
                                    <div className="mark-gridline vertical"></div>
                                    <div className="hero-orbit-center">
                                        <img src={logo} alt="OpenThink logo" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="about-section about-band">
                    <div className="about-shell">
                        <div className="about-band-grid">
                            {signals.map((item, index) => (
                                <div
                                    key={item.label}
                                    className="band-item"
                                    style={{ 
                                        '--band-color': colorMap[item.color].color,
                                        transitionDelay: `${index * 100}ms`
                                    }}
                                    data-reveal
                                >
                                    <strong>{item.value}</strong>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <div className="about-shell">
                        <div className="about-heading-row" data-reveal>
                            <h2>What we stand for</h2>
                            <p>
                                We kept this section intentionally compact: three foundations, clearly stated,
                                because the platform should feel focused before it feels impressive.
                            </p>
                        </div>

                        <div className="about-principles">
                            {principles.map((item, index) => (
                                <article
                                    key={item.title}
                                    className="principle-card"
                                    style={{
                                        '--card-color': colorMap[item.color].color,
                                        '--card-soft': colorMap[item.color].soft,
                                        transitionDelay: `${index * 120}ms`
                                    }}
                                    data-reveal
                                >
                                    <span className="principle-id">{item.id}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="about-section about-story">
                    <div className="about-shell">
                        <div className="about-story-grid">
                            <div className="story-rail" data-reveal>
                                <h2 className="about-story-title">Our story in three moves</h2>
                                <p className="about-story-intro">
                                    Instead of a long company timeline, this page treats the story like a sequence of
                                    decisions. That keeps it more human and easier to scan.
                                </p>
                                <div className="story-rail-line"></div>
                                <p className="story-rail-note">
                                    Each stage answers a simple question: why we started, what we built, and where the
                                    platform is headed next.
                                </p>
                            </div>

                            <div className="story-list">
                                {story.map((item, index) => (
                                    <article 
                                        className="story-card" 
                                        key={item.step} 
                                        style={{ transitionDelay: `${index * 150}ms` }}
                                        data-reveal
                                    >
                                        <div className="story-step">{item.step}</div>
                                        <div className="story-copy">
                                            <h3>{item.title}</h3>
                                            <p>{item.text}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <div className="about-shell">
                        <h2 className="about-ethics-title" data-reveal>Editorial standards, stated plainly</h2>
                        <p className="about-ethics-intro" data-reveal>
                            The page closes the same way the platform should operate: with clear expectations, visible
                            standards, and no ambiguity about ethics or review.
                        </p>

                        <div className="about-ethics-grid">
                            <article className="ethics-card" data-reveal>
                                <h3>Publication ethics</h3>
                                <p>
                                    We follow COPE-aligned editorial practices, maintain a strict peer review process,
                                    and reject plagiarism, data fabrication, and undisclosed conflicts of interest
                                    without compromise.
                                </p>
                            </article>

                            <aside className="board-card" data-reveal>
                                <h3>Editorial board</h3>
                                <ul>
                                    {editorial.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </aside>
                        </div>
                    </div>
                </section>

                <CTA />
            </main>

            <Footer />
        </div>
    );
};

export default AboutUsPage;
