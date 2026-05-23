import React, { useRef } from 'react';
import academiaLogo from '../../assets/logos/academia.png';
import citeSeerLogo from '../../assets/logos/cite-seer.png';
import crossrefLogo from '../../assets/logos/crossref-logo-landscape-200.png';
import dimensionsLogo from '../../assets/logos/dimensions-2024-logo.png';
import doajLogo from '../../assets/logos/DOAJ_logo-colour.svg';
import isednLogo from '../../assets/logos/isedn.jpg';
import issuuLogo from '../../assets/logos/issuu.png';
import majorIndexingLogo from '../../assets/logos/major-indexing.webp';
import openAlexLogo from '../../assets/logos/OpenAlex_logo_2021.svg';
import pubmedLogo from '../../assets/logos/US-NLM-PubMed-Logo.svg.png';
import refSeekLogo from '../../assets/logos/ref-seek.png';
import researchGateLogo from '../../assets/logos/research-gate.png';
import scholarLogo from '../../assets/logos/scholar_logo_64dp.png';
import scribdLogo from '../../assets/logos/scribd.gif';
import semanticScholarLogo from '../../assets/logos/semantic-scholar.png';
import wikiCfpLogo from '../../assets/logos/wiki-cfp.png';
import './IndexingLogoGallery.css';

const logos = [
    { name: 'PubMed', image: pubmedLogo, tone: 'cool', tilt: 'tilt-left' },
    { name: 'Google Scholar', image: scholarLogo, tone: 'light', tilt: 'tilt-wide-left' },
    { name: 'Crossref', image: crossrefLogo, tone: 'warm', tilt: 'tilt-left' },
    { name: 'DOAJ', image: doajLogo, tone: 'light', tilt: 'tilt-none' },
    { name: 'OpenAlex', image: openAlexLogo, tone: 'cool', tilt: 'tilt-right' },
    { name: 'Dimensions', image: dimensionsLogo, tone: 'light', tilt: 'tilt-right' },
    { name: 'Semantic Scholar', image: semanticScholarLogo, tone: 'cool', tilt: 'tilt-wide-right' },
    { name: 'ResearchGate', image: researchGateLogo, tone: 'warm', tilt: 'tilt-left' },
    { name: 'Academia', image: academiaLogo, tone: 'light', tilt: 'tilt-none' },
    { name: 'CiteSeerX', image: citeSeerLogo, tone: 'cool', tilt: 'tilt-right' },
    { name: 'RefSeek', image: refSeekLogo, tone: 'warm', tilt: 'tilt-none' },
    { name: 'Scribd', image: scribdLogo, tone: 'light', tilt: 'tilt-left' },
    { name: 'Issuu', image: issuuLogo, tone: 'cool', tilt: 'tilt-right' },
    { name: 'WikiCFP', image: wikiCfpLogo, tone: 'light', tilt: 'tilt-none' },
    { name: 'iSEDN', image: isednLogo, tone: 'warm', tilt: 'tilt-left' },
    { name: 'Major Indexing', image: majorIndexingLogo, tone: 'cool', tilt: 'tilt-right' }
];

const IndexingLogoGallery = () => {
    const shellRef = useRef(null);
    const trackRef = useRef(null);
    const marqueeLogos = [...logos, ...logos, ...logos];

    // Animation logic intentionally commented out to keep the landing-page logos static.
    // useEffect(() => {
    //     const shell = shellRef.current;
    //     const track = trackRef.current;
    //
    //     if (!shell || !track) {
    //         return undefined;
    //     }
    //
    //     const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    //     let frameId = 0;
    //
    //     const updateCardFocus = () => {
    //         if (mediaQuery.matches) {
    //             return;
    //         }
    //
    //         const shellRect = shell.getBoundingClientRect();
    //         const centerX = shellRect.left + shellRect.width / 2;
    //         const focusRadius = shellRect.width * 0.22;
    //         const cards = track.querySelectorAll('.indexing-logo-gallery-card');
    //
    //         cards.forEach((card) => {
    //             const cardRect = card.getBoundingClientRect();
    //             const cardCenter = cardRect.left + cardRect.width / 2;
    //             const delta = cardCenter - centerX;
    //             const distance = Math.min(Math.abs(delta) / focusRadius, 1);
    //             const focus = 1 - distance;
    //             const direction = delta >= 0 ? 1 : -1;
    //
    //             card.style.setProperty('--focus', focus.toFixed(4));
    //             card.style.setProperty('--direction', `${direction}`);
    //         });
    //
    //         frameId = window.requestAnimationFrame(updateCardFocus);
    //     };
    //
    //     updateCardFocus();
    //
    //     const handleVisibility = () => {
    //         if (document.hidden) {
    //             window.cancelAnimationFrame(frameId);
    //             return;
    //         }
    //
    //         updateCardFocus();
    //     };
    //
    //     document.addEventListener('visibilitychange', handleVisibility);
    //
    //     return () => {
    //         window.cancelAnimationFrame(frameId);
    //         document.removeEventListener('visibilitychange', handleVisibility);
    //     };
    // }, []);

    return (
        <section className="indexing-logo-gallery-section">
            <div ref={shellRef} className="indexing-logo-gallery-shell">
                <div ref={trackRef} className="indexing-logo-gallery-track">
                    {marqueeLogos.map((partner, index) => (
                        <figure
                            key={`${partner.name}-${index}`}
                            className={`indexing-logo-gallery-card ${partner.tone} ${partner.tilt}`}
                        >
                            <img src={partner.image} alt={partner.name} loading="lazy" />
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndexingLogoGallery;
