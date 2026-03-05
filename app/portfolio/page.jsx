'use client';
import { useState, useEffect, useRef } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const locationSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const zoomSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>;
const starSvg = <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>;
const arrowSvg = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;

const portfolioItems = [
    { href: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', cat: 'kitchens', catLabel: 'Kitchen', title: 'Modern Kitchen Island', location: 'Dubai Marina', classes: 'tall' },
    { href: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', cat: 'bathrooms', catLabel: 'Bathroom', title: 'Master Bathroom', location: 'Palm Jumeirah' },
    { href: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80', cat: 'vanities', catLabel: 'Vanity', title: 'Double Vanity', location: 'Business Bay' },
    { href: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', cat: 'commercial', catLabel: 'Commercial', title: 'Hotel Reception Counter', location: 'Downtown Dubai', classes: 'wide' },
    { href: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80', src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', cat: 'furniture', catLabel: 'Furniture', title: 'Dining Table', location: 'JBR' },
    { href: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', cat: 'kitchens', catLabel: 'Kitchen', title: 'Contemporary Kitchen', location: 'Emirates Hills' },
    { href: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80', cat: 'bathrooms', catLabel: 'Bathroom', title: 'Spa-Style Bathroom', location: 'Arabian Ranches', classes: 'tall' },
    { href: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', cat: 'commercial', catLabel: 'Commercial', title: 'Restaurant Bar', location: 'DIFC' },
    { href: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80', src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', cat: 'vanities', catLabel: 'Vanity', title: 'Floating Vanity', location: 'City Walk' },
    { href: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80', src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80', cat: 'furniture', catLabel: 'Furniture', title: 'Custom TV Unit', location: 'Bluewaters', classes: 'wide' },
    { href: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', cat: 'kitchens', catLabel: 'Kitchen', title: 'Minimalist Kitchen', location: 'Al Barari' },
    { href: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80', src: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80', cat: 'bathrooms', catLabel: 'Bathroom', title: 'Modern Guest Bath', location: 'Marina Gate' },
    { href: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', cat: 'kitchens', catLabel: 'Kitchen', title: 'Contemporary Kitchen', location: 'Emirates Hills' },
    { href: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80', src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', cat: 'vanities', catLabel: 'Vanity', title: 'Floating Vanity', location: 'City Walk' },
];

const featuredProjects = [
    { badge: 'Project', title: 'City Walk', titleSpan: 'Apartment Renovation', mainImg: 'https://capitalbaths.com/public/storage/projects/December2025/gU8j0GzwhLG99IUDkzQL.webp', thumbImg: 'https://capitalbaths.com/public/storage/projects/renovation/20251206_152946.webp', desc1: "This project involved the renovation of bathroom spaces in an apartment at City Walk, Dubai (Building 809). The scope included the master bathroom, powder room, and kids' bathroom counter renovation, focusing on improved functionality and modern aesthetics.", desc2: "All works were carefully planned and executed to ensure a smooth process and high-quality finish. The project was completed on time, delivering a clean, cohesive, and contemporary result that met the client's expectations.", details: [{ l: 'Location', v: 'City Walk, Dubai' }, { l: 'Material', v: 'Calacatta Gold Porcelain' }, { l: 'Scope', v: 'full interior renovation' }, { l: 'Duration', v: 'Residential' }], link: 'https://capitalbaths.com/projects/city-walk' },
    { badge: 'Project', title: 'Bathroom Renovation', titleSpan: 'In Villa Frond E Palm Jumeirah', mainImg: 'https://capitalbaths.com/public/storage/projects/October2025/Npl9WAXUge1ccjz12u6W.jpeg', thumbImg: 'https://capitalbaths.com/public/storage/projects/palm-jumeirah-frond-e-after-2.webp', desc1: "Bathroom renovation In Villa Frond E Palm Jumeirah : This premium bathroom renovation project in Palm Jumeirah, Frond E, showcases a complete transformation from a classic design to a sleek and modern luxury finish.", desc2: "The upgrade includes elegant marble finishes, integrated ambient lighting, a floating vanity with a seamless basin, and refined sanitary fixtures for a clean and sophisticated look.", details: [{ l: 'Location', v: 'Palm Jumeirah Frond E, Dubai' }, { l: 'Material', v: 'dark grey porcelain, custom-illuminated floating vanity with integrated white porcelain basin, and modern fixtures for an elevated aesthetic.' }, { l: 'Scope', v: 'full interior renovation' }, { l: 'Duration', v: 'Residential' }], link: 'https://capitalbaths.com/projects/bathroom-renovation-in-villa-frond-e-palm-jumeirah' },
    { badge: 'Featured Project', title: 'Renovation of Mondia Group ', titleSpan: 'Dubai Internet City', mainImg: 'https://relocate-uae.com/wp-content/uploads/2024/06/dubaj-internet-siti-rajon.jpg', thumbImg: 'https://capitalbaths.com/public/storage/projects/mondia-group-design.jpeg', desc1: "This project involved the renovation of staff washrooms at the Mondia Group offices. The client required a complete upgrade within a very limited budget, focusing on functionality, durability, and a modern appearance.", desc2: "Warm-toned tiles were selected to create a comfortable and welcoming environment, complemented by black accessories for a clean, contemporary contrast.", details: [{ l: 'Location', v: 'Dubai Internet City' }, { l: 'Material', v: 'porcelain finishes, micro-cement walls, Mirrors , LED vanity, modern fixtures.' }, { l: 'Scope', v: 'Office Renovation' }, { l: 'Duration', v: 'Office' }], link: 'https://capitalbaths.com/projects/city-walk' },
    { badge: 'Featured Project', title: 'Complete Apartment Renovation,', titleSpan: 'Emirates Crown Tower', mainImg: 'https://capitalbaths.com/public/storage/projects/December2025/gU8j0GzwhLG99IUDkzQL.webp', thumbImg: 'https://capitalbaths.com/public/storage/projects/renovation/20251206_152946.webp', desc1: "This project involved the complete renovation of an apartment in Emirates Crown Tower, carried out under a strict timeline. Our scope covered end-to-end design and execution, including bathrooms, kitchen, TV unit, wardrobes, complete flooring, ceiling works, and balcony upgrades.", desc2: "The project was successfully completed within the agreed timeline, delivering a cohesive and refined finished look throughout the apartment.", details: [{ l: 'Location', v: 'Emirates Crown Tower' }, { l: 'Material', v: 'Porcelain' }, { l: 'Scope', v: 'Complete apartment renovation' }, { l: 'Duration', v: 'Residential' }], link: 'https://capitalbaths.com/projects/full-renovation-of-apartment-emirates-crown-tower' },
];

const testimonials = [
    { content: '"Exceptional quality and service. The team at iTOPS transformed our kitchen with a stunning Calacatta porcelain island. Professional from start to finish."', initials: 'SA', name: 'Sarah Al-Maktoum', role: 'Palm Jumeirah Villa' },
    { content: '"We\'ve used iTOPS for multiple hotel projects across Dubai. Their commercial capabilities and attention to deadlines make them our go-to partner."', initials: 'MR', name: 'Mohammed Rahman', role: 'Hospitality Developer' },
    { content: '"The custom dining table they created for us is absolutely stunning. It\'s become the centerpiece of our home. Highly recommend their furniture work."', initials: 'EK', name: 'Elena Kozlov', role: 'Downtown Dubai' },
];

const categories = [
    { count: '150+', title: 'Kitchens', desc: 'Islands, countertops & backsplashes', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', filter: 'kitchens' },
    { count: '200+', title: 'Bathrooms', desc: 'Vanities, walls & shower surrounds', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', filter: 'bathrooms' },
    { count: '50+', title: 'Commercial', desc: 'Hotels, restaurants & offices', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80', filter: 'commercial' },
    { count: '100+', title: 'Furniture', desc: 'Tables, TV units & custom pieces', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', filter: 'furniture' },
];

export default function PortfolioPage() {
    const [activeFilter, setActiveFilter] = useState('all');
    const containerRef = useRef(null);

    useEffect(() => {
        Fancybox.bind(containerRef.current, '[data-fancybox="portfolio"]', {
            Thumbs: { autoStart: true },
            Toolbar: { display: ['zoom', 'slideshow', 'fullscreen', 'close'] },
        });
        return () => Fancybox.destroy();
    }, []);

    const filtered = activeFilter === 'all' ? portfolioItems : portfolioItems.filter(i => i.cat === activeFilter);

    return (
        <div ref={containerRef}>
            {/* Page Hero */}
            <section className="page-hero">
                <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80')", opacity: 0.2 }}></div>
                <div className="page-hero-content">
                    <div className="page-hero-badge"><span>Our Work</span></div>
                    <h1 className="page-hero-title">Project <span>Portfolio</span></h1>
                    <p className="page-hero-desc">Explore our collection of completed projects showcasing premium porcelain craftsmanship across residential and commercial spaces in the UAE.</p>
                </div>
                <div className="breadcrumb" style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
                    <a href="/">Home</a><span>/</span><a href="/portfolio" className="breadcrumb-current">Portfolio</a>
                </div>
            </section>

            {/* Portfolio Stats */}
            <section className="portfolio-stats">
                <div className="container">
                    <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '3rem' }}>
                        <div className="stat-box"><div className="stat-box-number">500+</div><div className="stat-box-label">Projects Completed</div></div>
                        <div className="stat-box"><div className="stat-box-number">150+</div><div className="stat-box-label">Kitchen Projects</div></div>
                        <div className="stat-box"><div className="stat-box-number">200+</div><div className="stat-box-label">Bathroom Vanities</div></div>
                        <div className="stat-box"><div className="stat-box-number">50+</div><div className="stat-box-label">Commercial Spaces</div></div>
                    </div>
                </div>
            </section>

            {/* Filter */}
            <section className="filter-section">
                <div className="container">
                    <div className="filter-header">
                        <div className="filter-tabs">
                            {['all', 'kitchens', 'bathrooms', 'vanities', 'commercial', 'furniture'].map(f => (
                                <button key={f} className={`filter-tab ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
                                    {f === 'all' ? 'All Projects' : f.charAt(0).toUpperCase() + f.slice(1)}
                                </button>
                            ))}
                        </div>
                        <div className="filter-count">Showing <strong>{filtered.length}</strong> projects</div>
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="portfolio-section">
                <div className="container">
                    <div className="portfolio-masonry">
                        {filtered.map((item, i) => (
                            <a key={i} href={item.href} className={`portfolio-item ${item.classes || ''}`} data-fancybox="portfolio" data-caption={`${item.title} - ${item.location}`}>
                                <div className="portfolio-item-inner">
                                    <img src={item.src} alt={item.title} />
                                    <div className="portfolio-overlay">
                                        <span className="portfolio-category">{item.catLabel}</span>
                                        <h4 className="portfolio-title">{item.title}</h4>
                                        <div className="portfolio-location">{locationSvg}{item.location}</div>
                                    </div>
                                    <div className="portfolio-zoom">{zoomSvg}</div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            {featuredProjects.map((proj, i) => (
                <section key={i} className="featured-project">
                    <div className="container">
                        <div className="featured-grid">
                            <div className="featured-images">
                                <div className="featured-main-image"><img src={proj.mainImg} alt={proj.title} /></div>
                                <div className="featured-thumbnail"><img src={proj.thumbImg} alt={proj.title} /></div>
                            </div>
                            <div className="featured-content">
                                <div className="featured-badge"><span>{proj.badge}</span></div>
                                <h2 className="section-title">{proj.title} <span>{proj.titleSpan}</span></h2>
                                <p>{proj.desc1}</p>
                                <p>{proj.desc2}</p>
                                <div className="featured-details">
                                    {proj.details.map((d, j) => (
                                        <div key={j} className="featured-detail"><span className="featured-detail-label">{d.l}</span><span className="featured-detail-value">{d.v}</span></div>
                                    ))}
                                </div>
                                <a href="https://wa.me/971558185002?text=Hi, I'm interested in a similar project" className="btn btn-primary">Start Your Project {arrowSvg}</a>
                                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '10px' }}>Show The Project {arrowSvg}</a>
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* Categories */}
            <section className="categories-section">
                <div className="container">
                    <div className="categories-header">
                        <div className="section-label"><span>Browse By Category</span></div>
                        <h2 className="section-title">Project <span>Categories</span></h2>
                        <p>Explore our work across different project types and find inspiration for your next porcelain surface installation.</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((c, i) => (
                            <div key={i} className="category-card" onClick={() => setActiveFilter(c.filter)}>
                                <div className="category-card-bg" style={{ backgroundImage: `url('${c.img}')` }}></div>
                                <div className="category-card-overlay"></div>
                                <div className="category-card-content">
                                    <div className="category-card-count">{c.count}</div>
                                    <h4 className="category-card-title">{c.title}</h4>
                                    <p className="category-card-desc">{c.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials">
                <div className="container">
                    <div className="testimonials-header">
                        <div className="section-label"><span>Client Feedback</span></div>
                        <h2 className="section-title">What Our <span>Clients Say</span></h2>
                        <p>Read testimonials from homeowners and businesses who trusted iTOPS for their porcelain surface projects.</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial-card">
                                <div className="testimonial-quote">&quot;</div>
                                <div className="testimonial-rating">{[...Array(5)].map((_, j) => <span key={j}>{starSvg}</span>)}</div>
                                <p className="testimonial-content">{t.content}</p>
                                <div className="testimonial-author">
                                    <div className="testimonial-avatar">{t.initials}</div>
                                    <div className="testimonial-info"><h4>{t.name}</h4><p>{t.role}</p></div>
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
        </div>
    );
}
