import { useEffect, useState } from 'react';
import LandingPage from './pages/LandingPage';
import AboutUsPage from './pages/about_us';
import SubmitPaperPage from './pages/submit_paper';
import HowWorksPage from './pages/How_Works/hero';
import AuthorGuidelinesPage from './pages/authors/a_guidelines';
import AuthorResponsibilitiesPage from './pages/authors/a_responsibilities';
import CopyrightPage from './pages/authors/copyright';
import SubmissionGuidelinesPage from './pages/authors/submission_guidelines';
import PricingPage from './pages/Pricing';
import TermsPage from './pages/legal/terms';
import CookiePage from './pages/legal/cookie';
import PrivacyPage from './pages/legal/privacy';
import ContactPage from './pages/contact';
import PoliciesPage from './pages/policies';
import ScrollTracingBeam from './components/common/ScrollTracingBeam';
import { applySiteMetadata } from './utils/seo';

function App() {
  const [hash, setHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    applySiteMetadata(hash);
  }, [hash]);

  if (hash.startsWith('#/submit-paper')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <SubmitPaperPage />
      </div>
    );
  }

  if (hash.startsWith('#/about-us')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <AboutUsPage />
      </div>
    );
  }

  if (hash.startsWith('#/how-works')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <HowWorksPage />
      </div>
    );
  }

  if (hash.startsWith('#/author-guidelines')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <AuthorGuidelinesPage />
      </div>
    );
  }

  if (hash.startsWith('#/author-responsibilities')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <AuthorResponsibilitiesPage />
      </div>
    );
  }

  if (hash.startsWith('#/submission-guidelines')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <SubmissionGuidelinesPage />
      </div>
    );
  }

  if (hash.startsWith('#/copyright-and-licensing')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <CopyrightPage />
      </div>
    );
  }

  if (hash.startsWith('#/pricing')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <PricingPage />
      </div>
    );
  }

  if (hash.startsWith('#/terms-and-conditions')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <TermsPage />
      </div>
    );
  }

  if (hash.startsWith('#/contact')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <ContactPage />
      </div>
    );
  }

  if (hash.startsWith('#/cookie-policy')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <CookiePage />
      </div>
    );
  }

  if (hash.startsWith('#/privacy-policy')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <PrivacyPage />
      </div>
    );
  }

  if (hash.startsWith('#/policies')) {
    return (
      <div className="app-container">
        <ScrollTracingBeam />
        <PoliciesPage />
      </div>
    );
  }

  return (
    <div className="app-container">
      <ScrollTracingBeam />
      <LandingPage />
    </div>
  );
}

export default App
