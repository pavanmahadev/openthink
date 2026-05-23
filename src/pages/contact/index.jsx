import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import ContactHero from './Hero';
import ContactFormSection from './FormSection';
import './contact.css';
import { useHashScroll } from '../../utils/hashScroll';

const ContactPage = () => {
    useHashScroll({
        section: {
            hero: 'contact-hero'
        }
    });

    return (
        <div className="contact-page">
            <Header />
            <main className="contact-main">
                <ContactHero />
                <ContactFormSection />
            </main>
            <Footer />
        </div>
    );
};

export default ContactPage;
