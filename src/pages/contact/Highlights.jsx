const highlightCards = [
    {
        title: 'Structured editorial communication',
        body: 'Messages are easier to route when the request is framed with paper context, submission stage, and support need.'
    },
    {
        title: 'Built for researchers and publishing teams',
        body: 'The page is shaped for authors, institutions, editors, and collaboration partners without becoming visually noisy.'
    },
    {
        title: 'Brand-led and calm to use',
        body: 'The graphics lean into the ResearchXplore blue, cyan, and gold palette while keeping the legal and support tone professional.'
    }
];

const ContactHighlights = () => {
    return (
        <section className="contact-highlights">
            <div className="contact-shell">
                <div className="contact-highlights-grid">
                    {highlightCards.map((card) => (
                        <article key={card.title} className="contact-highlight-card">
                            <h3>{card.title}</h3>
                            <p>{card.body}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContactHighlights;
