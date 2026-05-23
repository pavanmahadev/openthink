import React from 'react';
import './IndexingPartnersSection.css';

const indexingPartners = [
    {
        name: 'Google Scholar',
        logo: 'GS',
        label: 'Discovery',
        detail: 'Improves researcher discovery across scholarly search.',
        accent: 'accent-cyan'
    },
    {
        name: 'Crossref',
        logo: 'cr',
        label: 'Metadata',
        detail: 'Connects DOI metadata cleanly across the publication lifecycle.',
        accent: 'accent-gold'
    },
    {
        name: 'Scopus',
        logo: 'S',
        label: 'Visibility',
        detail: 'Strengthens visibility in large academic indexing networks.',
        accent: 'accent-navy'
    },
    {
        name: 'Web of Science',
        logo: 'WoS',
        label: 'Reach',
        detail: 'Supports recognition across established citation ecosystems.',
        accent: 'accent-coral'
    },
    {
        name: 'DOAJ',
        logo: 'D',
        label: 'Open Access',
        detail: 'Highlights open-access publishing with clearer discoverability.',
        accent: 'accent-cyan'
    },
    {
        name: 'PubMed',
        logo: 'P',
        label: 'Biomedical',
        detail: 'Supports discoverability for health and biomedical audiences.',
        accent: 'accent-gold'
    },
    {
        name: 'OpenAlex',
        logo: 'OA',
        label: 'Knowledge Graph',
        detail: 'Extends structured discovery through open scholarly data.',
        accent: 'accent-navy'
    },
    {
        name: 'Dimensions',
        logo: 'd',
        label: 'Analytics',
        detail: 'Adds broader insight across citations, outputs, and attention.',
        accent: 'accent-coral'
    }
];

const indexingSignals = ['Indexing readiness', 'Trusted metadata flow', 'Broader academic reach'];

const IndexingPartnersSection = () => {
    return (
        <section className="indexing-partners-section">
            <div className="indexing-partners-shell">
                <div className="indexing-partners-copy" data-reveal="left">
                    <span className="indexing-eyebrow">Indexing partners</span>
                    <h2>Built to connect your publishing flow with the platforms researchers already trust.</h2>
                    <p>
                        OpenThink prepares cleaner metadata, stronger visibility, and a smoother handoff into the
                        indexing systems that expand academic reach.
                    </p>

                    <div className="indexing-signals">
                        {indexingSignals.map((signal) => (
                            <span key={signal}>{signal}</span>
                        ))}
                    </div>
                </div>

                <div className="indexing-partners-visual" aria-hidden="true" data-reveal="right" data-reveal-delay="1">
                    <div className="indexing-ambient ambient-one"></div>
                    <div className="indexing-ambient ambient-two"></div>
                    <div className="partner-marquee marquee-forward">
                        <div className="partner-marquee-track">
                            {[...indexingPartners, ...indexingPartners].map((partner, index) => (
                                <span key={`${partner.name}-forward-${index}`} className={`partner-pill ${partner.accent}`}>
                                    <span className="partner-pill-mark">{partner.logo}</span>
                                    <span className="partner-pill-name">{partner.name}</span>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="indexing-grid">
                        {indexingPartners.map((partner) => (
                            <article key={partner.name} className={`indexing-card ${partner.accent}`}>
                                <div className="indexing-card-logo">
                                    <span className="indexing-card-mark">{partner.logo}</span>
                                    <span className="indexing-card-wordmark">{partner.name}</span>
                                </div>
                                <span className="indexing-card-label">{partner.label}</span>
                                <p>{partner.detail}</p>
                            </article>
                        ))}
                    </div>

                    <div className="partner-marquee marquee-reverse">
                        <div className="partner-marquee-track">
                            {[...indexingPartners.slice().reverse(), ...indexingPartners.slice().reverse()].map((partner, index) => (
                                <span key={`${partner.name}-reverse-${index}`} className={`partner-pill ${partner.accent}`}>
                                    <span className="partner-pill-mark">{partner.logo}</span>
                                    <span className="partner-pill-name">{partner.label}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndexingPartnersSection;
