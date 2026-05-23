import { useEffect, useRef } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

import Hero from './components/Hero';
import Features from './components/Features';
import PublishingTeam from './components/PublishingTeam';
import PublishingExperience from './components/PublishingExperience';
import PublishingAdvantage from './components/PublishingAdvantage';
import CTA from './components/CTA';
import './LandingPage.css';
import { useHashScroll } from '../../utils/hashScroll';

const LandingPage = () => {
    const mainRef = useRef(null);

    useHashScroll({
        section: {
            hero: 'home-hero'
        }
    });

    useEffect(() => {
        const target = mainRef.current;
        if (!target) {
            return undefined;
        }

        const updateScrollVars = () => {
            const scrollTop = window.scrollY || window.pageYOffset || 0;
            const docHeight = Math.max(document.body.scrollHeight - window.innerHeight, 1);
            const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);

            target.style.setProperty('--page-scroll', `${scrollTop.toFixed(1)}px`);
            target.style.setProperty('--page-progress', progress.toFixed(4));
        };

        let ticking = false;

        const onScroll = () => {
            if (ticking) {
                return;
            }

            ticking = true;
            window.requestAnimationFrame(() => {
                updateScrollVars();
                ticking = false;
            });
        };

        updateScrollVars();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', updateScrollVars);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', updateScrollVars);
        };
    }, []);

    useEffect(() => {
        const target = mainRef.current;
        if (!target) {
            return undefined;
        }

        const revealNodes = Array.from(target.querySelectorAll('[data-reveal]'));
        if (!revealNodes.length) {
            return undefined;
        }

        target.classList.add('reveal-ready');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                threshold: 0.18,
                rootMargin: '0px 0px -8% 0px'
            }
        );

        revealNodes.forEach((node) => {
            const rect = node.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) {
                node.classList.add('is-visible');
                return;
            }

            observer.observe(node);
        });

        return () => {
            target.classList.remove('reveal-ready');
            observer.disconnect();
        };
    }, []);

    return (
        <div className="landing-page-container">
            <Header />
            <main ref={mainRef} className="landing-page-main">
                <div className="page-parallax page-parallax-top" aria-hidden="true"></div>
                <div className="page-parallax page-parallax-mid" aria-hidden="true"></div>
                <div className="page-parallax page-parallax-bottom" aria-hidden="true"></div>
                <Hero />
                <Features />
                <PublishingTeam />
                <PublishingExperience />
                <PublishingAdvantage />

                <CTA />
            </main>
            <Footer />
        </div>
    );
};

export default LandingPage;
