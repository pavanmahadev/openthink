const contactChannels = [
    {
        title: 'Editorial support',
        body: 'For submission flow, review process, paper readiness, and publication questions.',
        tone: 'cyan'
    },
    {
        title: 'General enquiry',
        body: 'For platform questions, access issues, and service-related requests.',
        tone: 'blue'
    },
    {
        title: 'Partnership desk',
        body: 'For institutional tie-ups, publishing initiatives, and collaboration proposals.',
        tone: 'gold'
    }
];

const ContactFormSection = () => {
    return (
        <section className="contact-form-section">
            <div className="contact-shell contact-form-grid">
                <div className="contact-form-panel">
                    <div className="contact-panel-head">
                        <span className="contact-panel-kicker">Enquiry Form</span>
                        <h2>Send a message with the right context</h2>
                        <p>
                            Fill in the essentials and route your request cleanly. The more specific the enquiry,
                            the easier it is for the right team to respond with something useful.
                        </p>
                    </div>

                    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                        <div className="contact-form-grid-fields">
                            <label className="contact-field">
                                <span>Full name</span>
                                <input type="text" placeholder="Your full name" />
                            </label>

                            <label className="contact-field">
                                <span>Email address</span>
                                <input type="email" placeholder="you@example.com" />
                            </label>

                            <label className="contact-field">
                                <span>Organisation</span>
                                <input type="text" placeholder="University, journal, company, or institution" />
                            </label>

                            <label className="contact-field">
                                <span>Enquiry type</span>
                                <select defaultValue="">
                                    <option value="" disabled>Select enquiry type</option>
                                    <option>Editorial support</option>
                                    <option>Submission help</option>
                                    <option>Publishing information</option>
                                    <option>Partnership request</option>
                                    <option>General enquiry</option>
                                </select>
                            </label>

                            <label className="contact-field contact-field-full">
                                <span>Subject</span>
                                <input type="text" placeholder="Short summary of your enquiry" />
                            </label>

                            <label className="contact-field contact-field-full">
                                <span>Message</span>
                                <textarea placeholder="Tell us what you need, include paper title or topic if relevant, and mention any timeline details." />
                            </label>
                        </div>

                        <label className="contact-consent">
                            <input type="checkbox" />
                            <span>I confirm the information shared is accurate and relevant to this enquiry.</span>
                        </label>

                        <div className="contact-form-actions">
                            <button type="submit" className="contact-submit-button">Send Enquiry</button>
                        </div>
                    </form>
                </div>

                <aside className="contact-side-stack">
                    {contactChannels.map((channel) => (
                        <article key={channel.title} className={`contact-channel-card ${channel.tone}`}>
                            <span className="contact-channel-tag">{channel.title}</span>
                            <p>{channel.body}</p>
                        </article>
                    ))}

                    <article className="contact-response-card">
                        <h3>Best way to reach us</h3>
                        <ul>
                            <li>Use a clear subject line.</li>
                            <li>Mention the paper title if applicable.</li>
                            <li>Pick the closest enquiry type.</li>
                            <li>Add timeline context if the request is urgent.</li>
                        </ul>
                    </article>
                </aside>
            </div>
        </section>
    );
};

export default ContactFormSection;
