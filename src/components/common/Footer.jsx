import React from 'react';
import logo from '../../assets/logo.png';
import { withHeroSection } from '../../utils/routes';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href={withHeroSection('#/')} className="footer-brand-mark">
                            <img src={logo} alt="ResearchXplore Logo" className="logo-img" style={{ height: '38px' }} />
                            <span>ResearchXplore</span>
                        </a>
                        <p className="brand-description">
                            A cleaner publishing experience for journals, reviewers, and authors working across
                            engineering, science, and interdisciplinary research.
                        </p>
                        <div className="footer-status">
                            <span className="footer-status-dot"></span>
                            Submission window active
                        </div>
                    </div>

                    <div className="footer-links-grid">
                        <div className="footer-column">
                            <h4>Platform</h4>
                            <a href={withHeroSection('#/')}>Home</a>
                            <a href={withHeroSection('#/submit-paper')}>Submit Paper</a>
                            <a href="#paper-status">Track Status</a>
                            <a href={withHeroSection('#/how-works')}>How It Works</a>
                        </div>
                        <div className="footer-column">
                            <h4>Company</h4>
                            <a href={withHeroSection('#/about-us')}>About Us</a>
                            <a href="#">Editorial Team</a>
                            <a href={withHeroSection('#/contact')}>Contact</a>
                            <a href="#">Partnerships</a>
                        </div>
                        <div className="footer-column">
                            <h4>Resources</h4>
                            <a href={withHeroSection('#/submission-guidelines')}>Submission Guide</a>
                            <a href={withHeroSection('#/author-responsibilities')}>Author Support</a>
                            <a href="#">Review Standards</a>
                            <a href={withHeroSection('#/policies')}>Publication Policies</a>
                        </div>
                        <div className="footer-column">
                            <h4>Legal</h4>
                            <a href={withHeroSection('#/privacy-policy')}>Privacy Policy</a>
                            <a href={withHeroSection('#/terms-and-conditions')}>Terms and Conditions</a>
                            <a href={withHeroSection('#/cookie-policy')}>Cookie Policy</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} ResearchXplore. All rights reserved.</p>
                    <div className="social-links">
                        <a href="#" aria-label="LinkedIn">LinkedIn</a>
                        <a href="#" aria-label="X">X</a>
                        <a href="#" aria-label="Email">Email</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
