const ContactHero = () => {
    return (
        <section className="contact-hero" id="contact-hero">
            <div className="contact-shell contact-hero-grid">
                <div className="contact-hero-copy">
                    <span className="contact-kicker">Contact Us</span>
                    <h1 className="contact-title">
                        Let the next <span>research conversation</span> start clearly.
                    </h1>
                    <p className="contact-lead">
                        Reach ResearchXplore for submission questions, editorial guidance, publishing support,
                        collaborations, or general platform enquiries. The page is designed to feel direct,
                        calm, and easy to act on.
                    </p>

                    <div className="contact-pill-row">
                        <span className="contact-pill">Editorial enquiries</span>
                        <span className="contact-pill">Publishing support</span>
                        <span className="contact-pill">Partnership requests</span>
                    </div>

                    <div className="contact-hero-note">
                        We prefer clear messages with the paper topic, the type of help you need, and your best
                        contact details so the reply can move faster.
                    </div>
                </div>

                <div className="contact-hero-visual" aria-hidden="true">
                    <div className="contact-orb contact-orb-a"></div>
                    <div className="contact-orb contact-orb-b"></div>
                    <div className="contact-orb contact-orb-c"></div>

                    <div className="contact-editorial-stack">
                        <div className="editorial-sheet editorial-sheet-back">
                            <span className="editorial-badge">Editorial</span>
                            <strong>Review scope, policy, and submission questions</strong>
                            <div className="editorial-lines">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>

                        <div className="editorial-sheet editorial-sheet-mid">
                            <span className="editorial-badge">Support</span>
                            <strong>Clearer routes for authors, editors, and publishing teams</strong>
                            <div className="editorial-lines">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>

                        <div className="editorial-sheet editorial-sheet-front">
                            <span className="editorial-badge">ResearchXplore</span>
                            <h3>Send the right enquiry, faster.</h3>
                            <p>Simple subject, clear context, better response path.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactHero;
