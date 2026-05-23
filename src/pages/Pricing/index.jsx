import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import Hero from './Hero';
import Plans from './Plans';
import CTA from '../LandingPage/components/CTA';
import './pricing.css';
import { useHashScroll } from '../../utils/hashScroll';

const PricingPage = () => {
  useHashScroll({
    section: {
      hero: 'pricing-hero',
    },
  });

  return (
    <div className="pricing-page">
      <Header />
      <main className="pricing-main">
        <Hero />
        <Plans />
        <div className="pricing-cta-wrap">
          <CTA />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PricingPage;
