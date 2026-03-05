'use client';
import { useState, useRef } from 'react';

const phoneSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const whatsappSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>;
const emailSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const locationSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const clockSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const sendSvg = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const chevronSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>;
const directionsSvg = <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>;

const faqItems = [
    { q: 'What areas do you serve?', a: 'We serve all areas across the UAE including Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain. We offer free delivery and installation within these emirates.' },
    { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity. Simple countertop installations typically take 3-5 working days from template to installation. Larger projects like full kitchen or bathroom renovations may take 2-4 weeks.' },
    { q: 'Do you offer free consultations?', a: 'Yes! We offer free consultations and site visits within the UAE. Our experts will assess your space, discuss your requirements, and provide a detailed quote with no obligation.' },
    { q: 'What warranty do you offer?', a: 'We offer a comprehensive warranty on all our products and installations. Porcelain surfaces come with up to 25 years warranty, while our workmanship is guaranteed for 5 years. Specific warranty terms vary by product.' },
];

export default function ContactPage() {
    const [activeFaq, setActiveFaq] = useState(null);
    const formRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(formRef.current);
        const data = Object.fromEntries(formData);

        let message = `Hi iTOPS! I'd like to inquire about your services.\n\n`;
        message += `Name: ${data.firstName} ${data.lastName}\n`;
        message += `Email: ${data.email}\n`;
        message += `Phone: ${data.phone}\n`;
        if (data.service) message += `Service: ${data.service}\n`;
        message += `\nMessage: ${data.message}`;

        const whatsappUrl = `https://wa.me/971558185002?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <>
            {/* Page Hero */}
            <section className="page-hero" style={{ height: '60vh', minHeight: '500px' }}>
                <div className="page-hero-bg" style={{ backgroundImage: "url('https://capitalbaths.com/public//storage/products/May2025/mTTCDREtwefLCDjAOBjG.webp')", opacity: 0.15 }}></div>
                <div className="page-hero-content">
                    <div className="page-hero-badge"><span>Get In Touch</span></div>
                    <h1 className="page-hero-title">Contact <span>Us</span></h1>
                    <p className="page-hero-desc">Have a question or ready to start your project? We&apos;d love to hear from you. Reach out through any channel below.</p>
                </div>
                <div className="breadcrumb" style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
                    <a href="/">Home</a><span>/</span><a href="/contact" className="breadcrumb-current">Contact</a>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="contact-methods">
                <div className="container">
                    <div className="contact-methods-grid">
                        <div className="contact-method-card">
                            <div className="contact-method-icon">{phoneSvg}</div>
                            <h4>Call Us</h4>
                            <p>Speak directly with our team</p>
                            <a href="tel:+971558185002" className="contact-method-link">+971 55 818 5002</a>
                        </div>
                        <div className="contact-method-card whatsapp">
                            <div className="contact-method-icon">{whatsappSvg}</div>
                            <h4>WhatsApp</h4>
                            <p>Quick response guaranteed</p>
                            <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="contact-method-link">Chat Now →</a>
                        </div>
                        <div className="contact-method-card">
                            <div className="contact-method-icon">{emailSvg}</div>
                            <h4>Email Us</h4>
                            <p>Get detailed information</p>
                            <a href="mailto:info@itopsceramics.com" className="contact-method-link">info@itopsceramics.com</a>
                        </div>
                        <div className="contact-method-card">
                            <div className="contact-method-icon">{locationSvg}</div>
                            <h4>Visit Us</h4>
                            <p>See our facility in person</p>
                            <a href="#map" className="contact-method-link">Get Directions →</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="contact-main" id="contact-form">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info">
                            <div className="contact-info-header">
                                <div className="section-label"><span>Reach Out</span></div>
                                <h2 className="section-title">Let&apos;s Start a <span>Conversation</span></h2>
                                <p>Whether you&apos;re planning a new kitchen, bathroom renovation, or custom furniture piece, our team is here to help bring your vision to life.</p>
                            </div>

                            <div className="info-cards">
                                <div className="info-card">
                                    <div className="info-card-icon">{locationSvg}</div>
                                    <div className="info-card-content">
                                        <h4>Our Location</h4>
                                        <p>Al Jurf Industrial Area 2<br />Ajman, United Arab Emirates</p>
                                    </div>
                                </div>
                                <div className="info-card">
                                    <div className="info-card-icon">{phoneSvg}</div>
                                    <div className="info-card-content">
                                        <h4>Phone Numbers</h4>
                                        <p><a href="tel:+971558185002">+971 55 818 5002</a><br /><a href="tel:+971554462732">+971 55 446 2732</a></p>
                                    </div>
                                </div>
                                <div className="info-card">
                                    <div className="info-card-icon">{emailSvg}</div>
                                    <div className="info-card-content">
                                        <h4>Email Address</h4>
                                        <p><a href="mailto:info@itopsceramics.com">info@itopsceramics.com</a><br /><a href="mailto:sales@itopsceramics.com">sales@itopsceramics.com</a></p>
                                    </div>
                                </div>
                            </div>

                            <div className="working-hours">
                                <h4>{clockSvg} Working Hours</h4>
                                <ul className="hours-list">
                                    <li><span>Saturday - Thursday</span><span>8:00 AM - 6:00 PM</span></li>
                                    <li><span>Friday</span><span>9:00 AM - 1:00 PM</span></li>
                                    <li className="closed"><span>Public Holidays</span><span>Closed</span></li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <div className="contact-form-header">
                                <h3>Send Us a Message</h3>
                                <p>Fill out the form below and we&apos;ll get back to you within 24 hours.</p>
                            </div>
                            <form className="contact-form" id="contactForm" ref={formRef} onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>First Name <span className="required">*</span></label>
                                        <input type="text" name="firstName" placeholder="John" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name <span className="required">*</span></label>
                                        <input type="text" name="lastName" placeholder="Doe" required />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Email Address <span className="required">*</span></label>
                                        <input type="email" name="email" placeholder="john@example.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone Number <span className="required">*</span></label>
                                        <input type="tel" name="phone" placeholder="+971 50 000 0000" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Service Required</label>
                                    <select name="service">
                                        <option value="">Select a service...</option>
                                        <option value="kitchen">Kitchen Countertops</option>
                                        <option value="bathroom">Bathroom Vanities</option>
                                        <option value="furniture">Custom Furniture</option>
                                        <option value="commercial">Commercial Project</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Your Message <span className="required">*</span></label>
                                    <textarea name="message" placeholder="Tell us about your project..." required></textarea>
                                </div>
                                <div className="form-submit">
                                    <button type="submit" className="btn btn-primary">
                                        Send Message {sendSvg}
                                    </button>
                                    <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                        WhatsApp
                                    </a>
                                </div>
                                <p className="form-note">By submitting this form, you agree to our privacy policy. We&apos;ll never share your information.</p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section" id="map">
                <div className="container">
                    <div className="map-header">
                        <div className="section-label"><span>Find Us</span></div>
                        <h2 className="section-title">Visit Our <span>Facility</span></h2>
                        <p>Located in the heart of Ajman&apos;s industrial area, our state-of-the-art facility is easy to reach from Dubai, Sharjah, and beyond.</p>
                    </div>
                    <div className="map-container">
                        <div className="map-info-card">
                            <h4>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                iTOPS Italia Ceramica
                            </h4>
                            <p>Al Jurf Industrial Area 2<br />Near Emirates Road<br />Ajman, UAE</p>
                            <a href="https://maps.google.com/?q=25.4052,55.5136" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                Get Directions {directionsSvg}
                            </a>
                        </div>
                        <div className="map-wrapper">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9129.93515958267!2d55.521398!3d25.432212000000003!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5f9f44e0b0925%3A0x8042b899e844b7ed!2sAl%20Italiya%20ceramic%20tiles%20%26%20sanitary%20ware%20manufacturing%20LLC!5e1!3m2!1sen!2sae!4v1765447851188!5m2!1sen!2sae" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Contact Bar */}
            <section className="quick-contact" style={{ marginTop: '20px' }}>
                <div className="container">
                    <div className="quick-contact-grid">
                        <a href="tel:+971558185002" className="quick-contact-item">
                            <div className="quick-contact-icon">{phoneSvg}</div>
                            <div className="quick-contact-content">
                                <h5>Call Us Directly</h5>
                                <p>+971 55 818 5002</p>
                            </div>
                        </a>
                        <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="quick-contact-item whatsapp">
                            <div className="quick-contact-icon">{whatsappSvg}</div>
                            <div className="quick-contact-content">
                                <h5>WhatsApp Us</h5>
                                <p>Quick Response</p>
                            </div>
                        </a>
                        <a href="mailto:info@itopsceramics.com" className="quick-contact-item">
                            <div className="quick-contact-icon">{emailSvg}</div>
                            <div className="quick-contact-content">
                                <h5>Email Us</h5>
                                <p>info@itopsceramics.com</p>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="faq contact-faq">
                <div className="container">
                    <div className="faq-header">
                        <div className="section-label"><span>FAQ</span></div>
                        <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
                        <p>Find answers to common questions about our services, processes, and policies.</p>
                    </div>
                    <div className="faq-grid">
                        {faqItems.map((item, i) => (
                            <div key={i} className={`faq-item ${activeFaq === i ? 'active' : ''}`}>
                                <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                                    <h4>{item.q}</h4>
                                    <div className="icon">{chevronSvg}</div>
                                </button>
                                <div className="faq-answer" style={{ maxHeight: activeFaq === i ? '200px' : '0', overflow: 'hidden', transition: 'max-height 0.4s ease' }}>
                                    <div className="faq-answer-content">{item.a}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Transform Your Space?</h2>
                        <p>Get in touch today for a free consultation. Our team is ready to help you create something extraordinary.</p>
                        <a href="https://wa.me/971558185002?text=Hi%20iTOPS!%20I'm%20interested%20in%20getting%20a%20quote%20for%20my%20project." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ fontSize: '1rem', padding: '1.25rem 3rem' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                            Start WhatsApp Chat
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
