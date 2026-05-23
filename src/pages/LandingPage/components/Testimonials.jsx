import React from 'react';
import './Testimonials.css';

const testimonialsData = [
    {
        name: 'Sarah Jenkins',
        role: 'Product Manager at TechFlow',
        quote: '"Modula completely transformed how our team builds products. We shipped our latest feature in half the time."',
        avatar: '👩‍💼'
    },
    {
        name: 'David Chen',
        role: 'Founder, StartupInc',
        quote: '"The attention to detail and out-of-the-box performance is just incredible. Worth every penny."',
        avatar: '👨‍💻'
    },
    {
        name: 'Elena Rodriguez',
        role: 'Lead Developer at Nexus',
        quote: '"I rarely write reviews, but Modula is a game-changer. The developer experience is unmatched."',
        avatar: '🧑‍🚀'
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <h2 className="section-title">Loved by developers worldwide</h2>
                <div className="testimonials-grid">
                    {testimonialsData.map((testimonial, index) => (
                        <div key={index} className="testimonial-card">
                            <p className="testimonial-quote">{testimonial.quote}</p>
                            <div className="testimonial-author">
                                <div className="avatar">{testimonial.avatar}</div>
                                <div className="author-info">
                                    <h4 className="author-name">{testimonial.name}</h4>
                                    <span className="author-role">{testimonial.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
