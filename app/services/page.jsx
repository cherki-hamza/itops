'use client';
import { useState } from 'react';

const checkSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const plusSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;

const serviceBlocks = [
    { num: '01', title: 'Custom Fabrication', desc: "Our advanced fabrication facility utilizes precision CNC machinery and skilled artisans to transform large-format porcelain slabs into bespoke surfaces. Every cut, edge, and finish is executed with meticulous attention to detail.", features: ['Precision CNC Cutting', 'Custom Edge Profiles', 'Sink & Cooktop Cutouts', 'Waterjet Detailing'], img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80' },
    { num: '02', title: 'Kitchen Countertops', desc: "Transform your kitchen with our premium porcelain countertops. Engineered for durability and beauty, our surfaces resist heat, scratches, and stains while maintaining their pristine appearance for years to come.", features: ['Heat Resistant', 'Scratch Proof', 'Stain Resistant', 'UV Stable Colors'], img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80' },
    { num: '03', title: 'Bathroom Vanities', desc: "Elevate your bathroom with our custom porcelain vanities. From floating designs to integrated basins, we create surfaces that combine functionality with sophisticated aesthetics for the ultimate bathroom experience.", features: ['Integrated Basins', 'Water Resistant', 'Custom Sizes', 'Modern Finishes'], img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80' },
    { num: '04', title: 'Commercial Projects', desc: "Partner with us for large-scale commercial installations. From hotel lobbies to restaurant counters, retail spaces to office receptions, we deliver professional-grade surfaces that make lasting impressions.", features: ['Hotel & Hospitality', 'Restaurant & F&B', 'Retail Spaces', 'Corporate Offices'], img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80' },
    { num: '05', title: 'Installation & Delivery', desc: "Our service doesn't end at fabrication. With our fleet of 6 professional delivery vans and expert installation teams, we ensure your surfaces are delivered safely and installed perfectly across all Emirates.", features: ['UAE-Wide Delivery', 'Professional Installers', 'Safe Handling', 'On-Time Scheduling'], img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80' },
];

const processSteps = [
    { title: 'Consultation', desc: "We begin with a detailed consultation to understand your vision, requirements, and budget. Our team assesses your space and recommends the best materials and solutions." },
    { title: 'Design & Selection', desc: "Browse our extensive collection of porcelain, quartz, and marble options. We help you select the perfect material that matches your aesthetic and functional needs." },
    { title: 'Templating', desc: "Our technicians visit your site to create precise digital templates. This ensures perfect fit and accounts for all cutouts, edges, and special requirements." },
    { title: 'Fabrication', desc: "Your surfaces are precision-cut and finished in our Ajman facility using advanced CNC machinery. Quality control checks ensure every piece meets our exacting standards." },
    { title: 'Installation', desc: "Our professional installation team delivers and fits your surfaces with care and precision. We leave your space clean and ready to enjoy your new premium surfaces." },
];

const specializations = [
    { title: 'Dining Tables', desc: 'Elegant porcelain dining tables that become the centerpiece of your space.', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80' },
    { title: 'TV Units', desc: 'Sleek entertainment units with durable porcelain surfaces.', img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80' },
    { title: 'Closets', desc: 'Custom wardrobe surfaces with premium finishes.', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80' },
    { title: 'Custom Joinery', desc: 'Bespoke furniture solutions tailored to your exact specifications.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80' },
];

const faqItems = [
    { q: 'What materials do you work with?', a: "We specialize in premium porcelain slabs, but also work with quartz, marble, and microcement. Our facility is equipped to handle large-format slabs up to 3200mm x 1600mm in various thicknesses." },
    { q: 'How long does fabrication take?', a: "Standard projects typically take 5-7 working days from templating to installation. Complex or large-scale projects may require 2-3 weeks. We'll provide a detailed timeline during consultation." },
    { q: 'Do you deliver outside Dubai?', a: "Yes! We deliver and install across all UAE Emirates including Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, and Umm Al Quwain. Our fleet of 6 vans ensures reliable delivery throughout the country." },
    { q: 'What warranty do you offer?', a: "We offer a comprehensive warranty on our fabrication work. Material warranties vary by brand and product but typically range from 10-25 years for porcelain surfaces. Full warranty details are provided with your quote." },
    { q: 'Can you match existing surfaces?', a: "We can often source matching or complementary materials for existing installations. Bring a sample or photos to our showroom and our team will help identify the best options for seamless integration." },
    { q: 'Do you handle removal of old counters?', a: "Yes, our installation team can remove and dispose of existing countertops as part of our service. This ensures a clean slate for your new surfaces and saves you the hassle of coordinating multiple contractors." },
];

export default function ServicesPage() {
    const [activeFaq, setActiveFaq] = useState(null);

    return (
        <>
            {/* Page Hero */}
            <section className="page-hero" style={{ height: '60vh', minHeight: '500px' }}>
                <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80')", opacity: 0.2 }}></div>
                <div className="page-hero-content">
                    <div className="page-hero-badge"><span>What We Offer</span></div>
                    <h1 className="page-hero-title">Premium Porcelain <span>Services</span></h1>
                    <p className="page-hero-desc">From concept to completion, we deliver comprehensive porcelain manufacturing solutions tailored to your unique requirements across the UAE.</p>
                </div>
                <div className="breadcrumb" style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
                    <a href="/">Home</a><span>/</span><a href="/services" className="breadcrumb-current">Services</a>
                </div>
            </section>

            {/* Services Introduction */}
            <section className="services-intro">
                <div className="container">
                    <div className="services-intro-grid">
                        <div className="services-intro-content">
                            <div className="section-label"><span>Our Expertise</span></div>
                            <h2 className="section-title">Crafting Excellence in Every <span>Surface</span></h2>
                            <p>At iTOPS Italia Ceramica, we specialize in transforming raw porcelain materials into stunning surfaces that define modern luxury. Our state-of-the-art facility in Ajman combines Italian craftsmanship traditions with cutting-edge technology.</p>
                            <p>Whether you&apos;re renovating a private residence, designing a commercial space, or developing a hospitality project, our team delivers precision-engineered surfaces that exceed expectations in both aesthetics and durability.</p>
                            <div className="services-intro-stats">
                                <div className="stat-item"><div className="stat-number">500+</div><div className="stat-label">Projects Completed</div></div>
                                <div className="stat-item"><div className="stat-number">9+</div><div className="stat-label">Years Experience</div></div>
                                <div className="stat-item"><div className="stat-number">100%</div><div className="stat-label">Quality Assured</div></div>
                            </div>
                        </div>
                        <div className="services-intro-image">
                            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="Premium Porcelain Manufacturing" />
                            <div className="services-intro-accent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Services */}
            <section className="main-services">
                <div className="container">
                    <div className="services-header">
                        <div className="section-label"><span>Our Services</span></div>
                        <h2 className="section-title">Comprehensive <span>Solutions</span></h2>
                        <p>From custom fabrication to professional installation, we handle every aspect of your porcelain surface project with precision and care.</p>
                    </div>
                </div>
                {serviceBlocks.map((s, i) => (
                    <div key={i} className="service-block">
                        <div className="service-block-content">
                            <div className="service-block-number">{s.num}</div>
                            <h3 className="service-block-title">{s.title}</h3>
                            <p className="service-block-desc">{s.desc}</p>
                            <div className="service-features">
                                {s.features.map((f, j) => (
                                    <div key={j} className="service-feature">{checkSvg}<span>{f}</span></div>
                                ))}
                            </div>
                        </div>
                        <div className="service-block-image">
                            <img src={s.img} alt={s.title} />
                            <div className="service-block-overlay"></div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Process */}
            <section className="process">
                <div className="container">
                    <div className="process-header">
                        <div className="section-label"><span>How We Work</span></div>
                        <h2 className="section-title">Our <span>Process</span></h2>
                        <p>From initial consultation to final installation, we guide you through every step of your project with transparency and expertise.</p>
                    </div>
                    <div className="process-timeline">
                        {processSteps.map((step, i) => (
                            <div key={i} className="process-step">
                                <div className="process-step-content">
                                    <h4 className="process-step-title">{step.title}</h4>
                                    <p className="process-step-desc">{step.desc}</p>
                                </div>
                                <div className="process-step-number">{i + 1}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations */}
            <section className="specializations">
                <div className="container">
                    <div className="specializations-header">
                        <div className="section-label"><span>Our Expertise</span></div>
                        <h2 className="section-title">Areas of <span>Specialization</span></h2>
                        <p>We excel in crafting premium surfaces for diverse applications, each requiring unique expertise and precision.</p>
                    </div>
                    <div className="specializations-grid">
                        {specializations.map((s, i) => (
                            <div key={i} className="spec-card">
                                <div className="spec-card-bg" style={{ backgroundImage: `url('${s.img}')` }}></div>
                                <div className="spec-card-overlay"></div>
                                <div className="spec-card-content">
                                    <h4 className="spec-card-title">{s.title}</h4>
                                    <p className="spec-card-desc">{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="pricing">
                <div className="container">
                    <div className="pricing-header">
                        <div className="section-label"><span>Packages</span></div>
                        <h2 className="section-title">Service <span>Packages</span></h2>
                        <p>Choose the package that fits your project needs. All packages include our quality guarantee and professional service.</p>
                    </div>
                    <div className="pricing-grid">
                        <div className="pricing-card">
                            <div className="pricing-card-header">
                                <h4 className="pricing-card-title">Essential</h4>
                                <p className="pricing-card-subtitle">Perfect for small projects</p>
                            </div>
                            <div className="pricing-card-body">
                                <ul className="pricing-features">
                                    {['Single Surface Fabrication', 'Standard Edge Profiles', 'Basic Cutouts Included', 'Dubai Delivery', 'Standard Installation'].map((f, i) => (
                                        <li key={i}>{checkSvg} {f}</li>
                                    ))}
                                </ul>
                                <a href="https://wa.me/971558185002?text=Hi, I'm interested in the Essential package" className="pricing-cta pricing-cta-outline">Get Quote</a>
                            </div>
                        </div>
                        <div className="pricing-card featured">
                            <div className="pricing-card-header">
                                <h4 className="pricing-card-title">Premium</h4>
                                <p className="pricing-card-subtitle">Complete kitchen or bathroom</p>
                            </div>
                            <div className="pricing-card-body">
                                <ul className="pricing-features">
                                    {['Multiple Surface Fabrication', 'Premium Edge Profiles', 'All Cutouts & Detailing', 'UAE-Wide Delivery', 'Priority Installation', 'Design Consultation'].map((f, i) => (
                                        <li key={i}>{checkSvg} {f}</li>
                                    ))}
                                </ul>
                                <a href="https://wa.me/971558185002?text=Hi, I'm interested in the Premium package" className="pricing-cta pricing-cta-primary">Get Quote</a>
                            </div>
                        </div>
                        <div className="pricing-card">
                            <div className="pricing-card-header">
                                <h4 className="pricing-card-title">Commercial</h4>
                                <p className="pricing-card-subtitle">Large-scale projects</p>
                            </div>
                            <div className="pricing-card-body">
                                <ul className="pricing-features">
                                    {['Bulk Fabrication', 'Custom Specifications', 'Project Management', 'Dedicated Account Manager', 'Volume Pricing'].map((f, i) => (
                                        <li key={i}>{checkSvg} {f}</li>
                                    ))}
                                </ul>
                                <a href="https://wa.me/971558185002?text=Hi, I'm interested in a Commercial project" className="pricing-cta pricing-cta-outline">Get Quote</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="faq">
                <div className="container">
                    <div className="faq-header">
                        <div className="section-label"><span>FAQ</span></div>
                        <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
                        <p>Find answers to common questions about our services, materials, and process.</p>
                    </div>
                    <div className="faq-grid">
                        {faqItems.map((item, i) => (
                            <div key={i} className={`faq-item ${activeFaq === i ? 'active' : ''}`}>
                                <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                                    {item.q}
                                    {plusSvg}
                                </button>
                                <div className="faq-answer">
                                    <p className="faq-answer-content">{item.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta" id="contact">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Project?</h2>
                        <p>Get in touch with our team to discuss your custom porcelain requirements. From design to delivery, we&apos;re here to help.</p>
                        <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn">Contact Us on WhatsApp <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                    </div>
                </div>
            </section>
        </>
    );
}
