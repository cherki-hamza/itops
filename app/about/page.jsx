export const metadata = {
    title: 'About Us',
    description: "Learn about iTOPS Italia Ceramica - UAE's premier porcelain manufacturing facility. Part of Capital Baths family, crafting excellence since 2016.",
};

export default function AboutPage() {
    return (
        <>
            {/* Page Hero */}
            <section className="page-hero">
                <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')" }}></div>
                <div className="page-hero-content">
                    <div className="page-hero-badge"><span>Est. 2016</span></div>
                    <h1 className="page-hero-title">Crafting <span>Excellence</span></h1>
                    <p className="page-hero-desc">Discover the story behind UAE&apos;s premier porcelain manufacturing facility. Where Italian craftsmanship meets Arabian innovation.</p>
                </div>
                <div className="breadcrumb" style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
                    <a href="/">Home</a><span>/</span><a href="/about" className="breadcrumb-current">About Us</a>
                </div>
            </section>

            {/* Our Story */}
            <section className="our-story">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-content">
                            <div className="section-label"><span>Our Story</span></div>
                            <h2 className="section-title">A Legacy of <span>Craftsmanship</span></h2>
                            <p>Founded in 2016, iTOPS Italia Ceramica emerged from a vision to bring world-class porcelain manufacturing to the UAE. What began as a dream has evolved into one of the region&apos;s most respected names in premium surface solutions.</p>
                            <p>As part of the Capital Baths &amp; Laveso The Art family, we&apos;ve combined Italian design philosophy with cutting edge technology to create surfaces that transform spaces. Our state-of-the-art facility in Ajman houses the latest CNC machinery, waterjet cutters, and precision equipment.</p>
                            <p>Every slab that leaves our facility carries the promise of excellence meticulously crafted, rigorously tested, and beautifully finished. We don&apos;t just manufacture surfaces; we create the foundation for extraordinary spaces.</p>
                            <div className="story-signature">
                                <div className="story-signature-name">The iTOPS Team</div>
                                <div className="story-signature-title">Crafting Excellence Since 2016</div>
                            </div>
                        </div>
                        <div className="story-images">
                            <img src="/images/factory1.png" alt="iTOPS Factory" className="story-image-main" />
                            <img src="/images/factory2.png" alt="CNC Machine" className="story-image-secondary" />
                            <div className="story-year-badge">
                                <span className="year">2016</span>
                                <span className="text">Since</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">1500<span>+</span></div>
                            <div className="stat-label">Projects Completed</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">9</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">200<span>+</span></div>
                            <div className="stat-label">Team Members</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">1500<span>%</span></div>
                            <div className="stat-label">Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="mission-vision">
                <div className="container">
                    <div className="mv-grid">
                        <div className="mv-card">
                            <div className="mv-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                            </div>
                            <h3>Our Mission</h3>
                            <p>To deliver exceptional porcelain surfaces that exceed expectations, combining Italian craftsmanship with innovative technology. We strive to transform every space into a masterpiece while maintaining the highest standards of quality, sustainability, and customer service.</p>
                        </div>
                        <div className="mv-card">
                            <div className="mv-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                            </div>
                            <h3>Our Vision</h3>
                            <p>To become the Middle East&apos;s leading porcelain manufacturing facility, recognized globally for our innovation, quality, and commitment to excellence. We envision a future where every premium project in the region features iTOPS craftsmanship.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="values">
                <div className="container">
                    <div className="values-header">
                        <div className="section-label"><span>Core Values</span></div>
                        <h2 className="section-title">What We <span>Stand For</span></h2>
                        <p>Our values guide everything we do, from the materials we select to the relationships we build.</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                            </div>
                            <h4>Excellence</h4>
                            <p>We pursue perfection in every cut, every finish, and every delivery. Quality is not negotiable.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            </div>
                            <h4>Integrity</h4>
                            <p>Transparency and honesty form the foundation of every client relationship we build.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                            </div>
                            <h4>Innovation</h4>
                            <p>We continuously invest in technology and training to stay at the forefront of our industry.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            </div>
                            <h4>Partnership</h4>
                            <p>We see every client as a partner, collaborating to achieve their vision with our expertise.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="timeline">
                <div className="container">
                    <div className="timeline-header">
                        <div className="section-label"><span>Our Journey</span></div>
                        <h2 className="section-title">Milestones That <span>Define Us</span></h2>
                        <p>From humble beginnings to becoming a regional leader in porcelain manufacturing.</p>
                    </div>
                    <div className="timeline-container">
                        {[
                            { year: '2016', title: 'The Beginning', desc: 'iTOPS Italia Ceramica was founded in Ajman with a vision to bring Italian craftsmanship to the UAE market.' },
                            { year: '2018', title: 'Capital Baths Partnership', desc: 'Joined forces with Capital Baths to expand our reach and capabilities in luxury bathroom renovations.' },
                            { year: '2020', title: 'Facility Expansion', desc: 'Invested in state-of-the-art CNC machinery and expanded our manufacturing facility to 50,000 sq ft.' },
                            { year: '2022', title: '500+ Projects Milestone', desc: 'Celebrated completing over 500 projects across residential, commercial, and hospitality sectors.' },
                            { year: '2024', title: 'Regional Recognition', desc: 'Recognized as one of the leading porcelain manufacturers in the Middle East region.' },
                        ].map((item, i) => (
                            <div key={i} className="timeline-item">
                                <div className="timeline-content">
                                    <span className="timeline-year">{item.year}</span>
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </div>
                                <div className="timeline-dot"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="team">
                <div className="container">
                    <div className="team-header">
                        <div className="section-label"><span>Our Team</span></div>
                        <h2 className="section-title">The People Behind <span>iTOPS - capitalbaths - Laveso The art</span></h2>
                        <p>Meet the dedicated professionals who bring passion and expertise to every project.</p>
                    </div>
                    <div className="team-grid">
                        <div className="team-card">
                            <div className="team-image">
                                <img src="https://www.clipartmax.com/png/middle/448-4480961_executive-ceo-icon.png" alt="Team Member" />
                            </div>
                            <h4>MR. Jamshid Rikhsivaevich</h4>
                            <div className="role">CEO</div>
                        </div>
                        <div className="team-card">
                            <div className="team-image">
                                <img src="https://www.clipartmax.com/png/middle/448-4480961_executive-ceo-icon.png" alt="Team Member" />
                            </div>
                            <h4>MR. Sayed Shujjat</h4>
                            <div className="role">CEO</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands */}
            <section className="brands">
                <div className="container">
                    <div className="brands-header">
                        <div className="section-label"><span>Our Family</span></div>
                        <h2 className="section-title">Part of Something <span>Bigger</span></h2>
                        <p>iTOPS is proud to be part of the Capital Baths family of brands, delivering excellence across the UAE.</p>
                    </div>
                    <div className="brands-grid">
                        <div className="brand-card">
                            <div className="brand-logo">Capital Baths</div>
                            <p>Dubai&apos;s leading luxury bathroom renovation specialists, transforming spaces with premium fixtures and expert craftsmanship.</p>
                            <a href="https://capitalbaths.com" target="_blank" rel="noopener noreferrer" className="brand-link">Visit Website <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                        </div>
                        <div className="brand-card">
                            <div className="brand-logo">Laveso The Art</div>
                            <p>Bespoke handcrafted basins and bathroom art pieces, where functionality meets artistic expression.</p>
                            <a href="https://capitalbaths.com" target="_blank" rel="noopener noreferrer" className="brand-link">Visit Website <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                        </div>
                        <div className="brand-card">
                            <div className="brand-logo">Future Art</div>
                            <p>Contemporary furniture and interior solutions, bringing modern design aesthetics to UAE homes.</p>
                            <a href="https://faliving.ae" target="_blank" rel="noopener noreferrer" className="brand-link">Visit Website <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="certifications">
                <div className="container">
                    <div className="cert-grid">
                        <div className="cert-item">
                            <div className="cert-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg></div>
                            <span>ISO Certified</span>
                        </div>
                        <div className="cert-item">
                            <div className="cert-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg></div>
                            <span>Quality Assured</span>
                        </div>
                        <div className="cert-item">
                            <div className="cert-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg></div>
                            <span>Eco-Friendly</span>
                        </div>
                        <div className="cert-item">
                            <div className="cert-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg></div>
                            <span>Award Winning</span>
                        </div>
                        <div className="cert-item">
                            <div className="cert-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div>
                            <span>25yr Warranty</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta" id="contact">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Project?</h2>
                        <p>Let&apos;s discuss how iTOPS can bring your vision to life with premium porcelain surfaces crafted with excellence.</p>
                        <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn">Contact Us on WhatsApp <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                    </div>
                </div>
            </section>
        </>
    );
}
