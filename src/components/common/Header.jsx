import React, { useEffect, useState } from 'react';
import logo from '../../assets/Group 1.svg';
import { withHeroSection } from '../../utils/routes';
import './Header.css';

const navItems = [
  { label: 'Home', href: withHeroSection('#/') },
  {
    label: 'Authors',
    href: '#authors',
    dropdownItems: [
      { label: 'Submission Guide', href: withHeroSection('#/submission-guidelines') },
      { label: 'Download Paper Template', href: '#download-template' },
      { label: 'Author Guidelines', href: withHeroSection('#/author-guidelines') },
      { label: 'Author Responsibilities', href: withHeroSection('#/author-responsibilities') },
      { label: 'Copyright & Consent', href: withHeroSection('#/copyright-and-licensing') },
      { label: 'Check Status', href: withHeroSection('#/submit-paper') },
    ],
  },
  { label: 'Archives', href: '#archives' },
  { label: 'Policies', href: withHeroSection('#/policies') },
  { label: 'Pricing', href: withHeroSection('#/pricing') },
  { label: 'About Us', href: withHeroSection('#/about-us') },
  { label: 'Contact Us', href: withHeroSection('#/contact') },
];

const Header = () => {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  const [logoRotation, setLogoRotation] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAuthorsOpen, setMobileAuthorsOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
      setMobileMenuOpen(false);
      setMobileAuthorsOpen(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let ticking = false;

    const updateLogoRotation = () => {
      const nextScrollY = window.scrollY || window.pageYOffset || 0;
      const delta = nextScrollY - lastScrollY;

      if (Math.abs(delta) >= 4) {
        const rotationStep = Math.sign(delta) * Math.min(Math.abs(delta), 12) * 0.04;
        setLogoRotation((prev) => prev + rotationStep);
        lastScrollY = nextScrollY;
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(updateLogoRotation);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isNavActive = (href) => {
    if (href === withHeroSection('#/')) {
      return currentHash === '#/' || currentHash === '' || currentHash === '#home' || currentHash.startsWith('#/?');
    }

    return currentHash === href || currentHash.startsWith(href.split('?')[0]);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href={withHeroSection('#/')} className="logo">
          <img
            src={logo}
            alt="ResearchXplore Logo"
            className="logo-img"
            style={{ transform: `rotate(${logoRotation}deg)` }}
          />
          <span className="logo-text-animated">ResearchXplore</span>
        </a>

        <nav className="nav-links">
          {navItems.map((item) => (
            <div key={item.label} className={`nav-item-container ${item.dropdownItems ? 'has-dropdown' : ''}`}>
              <a
                href={item.href}
                className={isNavActive(item.href) ? 'is-active' : ''}
              >
                {item.label}
                {item.dropdownItems && <span className="dropdown-arrow">▾</span>}
              </a>
              {item.dropdownItems && (
                <div className="dropdown-menu">
                  {item.dropdownItems.map((dropItem) => (
                    <a key={dropItem.label} href={dropItem.href} className="dropdown-item">
                      {dropItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={withHeroSection('#/submit-paper')}
            className={`btn-submit ${currentHash.startsWith('#/submit-paper') ? 'is-active' : ''}`}
          >
            Submit Paper
          </a>
        </div>

        <button
          type="button"
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`mobile-nav-panel ${mobileMenuOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav-links">
          {navItems.map((item) => (
            <div key={item.label} className="mobile-nav-item">
              {item.dropdownItems ? (
                <>
                  <button
                    type="button"
                    className={`mobile-nav-button ${isNavActive(item.href) ? 'is-active' : ''}`}
                    onClick={() => setMobileAuthorsOpen((open) => !open)}
                    aria-expanded={mobileAuthorsOpen}
                  >
                    <span>{item.label}</span>
                    <span className={`mobile-nav-arrow ${mobileAuthorsOpen ? 'is-open' : ''}`}>▾</span>
                  </button>
                  <div className={`mobile-submenu ${mobileAuthorsOpen ? 'is-open' : ''}`}>
                    {item.dropdownItems.map((dropItem) => (
                      <a key={dropItem.label} href={dropItem.href} className="mobile-submenu-link">
                        {dropItem.label}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className={`mobile-nav-link ${isNavActive(item.href) ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </nav>

        <div className="mobile-nav-actions">
          <a
            href={withHeroSection('#/submit-paper')}
            className={`btn-submit mobile-submit ${currentHash.startsWith('#/submit-paper') ? 'is-active' : ''}`}
          >
            Submit Paper
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
