import HeroSlider from '@/components/HeroSlider';
import SwiperCarousel from '@/components/SwiperCarousel';
import PortfolioGrid from '@/components/PortfolioGrid';
import GalleryGrid from '@/components/GalleryGrid';

const countertopSlides = [
    { src: '/images/kitchen1.jpeg', link: 'https://capitalbaths.com/kitchen/kitchen-cabinet', alt: 'Kitchen Counter' },
    { src: '/images/kitchen8.jpeg', link: 'https://capitalbaths.com/kitchen/kitchen-cabinet', alt: 'Kitchen Counter' },
    { src: '/images/kitchen4.jpeg', link: 'https://capitalbaths.com/kitchen/kitchen-cabinet', alt: 'Kitchen Counter' },
    { src: '/images/kitchen2.jpeg', link: 'https://capitalbaths.com/kitchen/kitchen-cabinet', alt: 'Kitchen Counter' },
    { src: '/images/bathroom8.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
    { src: '/images/bathroom6.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
    { src: '/images/bathroom1.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
    { src: '/images/bathroom7.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
    { src: '/images/bathroom.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
    { src: '/images/bathroom4.jpeg', link: 'https://capitalbaths.com/bathroom/bathroom-furniture/porcelain-counters', alt: 'Bathroom Counter' },
];

const tableSlides = [
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/WhatsApp-Image-2025-12-14-at-4.48.01-PM-1.jpeg', link: 'https://faliving.ae/product-category/dining-tables/', alt: 'Dining Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/dinning-table-1.webp', link: 'https://faliving.ae/product-category/dining-tables/', alt: 'Dining Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/modern-marble-dining-table-design-1024x683.png', link: 'https://faliving.ae/product-category/dining-tables/', alt: 'Dining Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/WhatsApp-Image-2025-11-23-at-9.43.26-AM.jpeg', link: 'https://faliving.ae/product-category/coffee-tables/', alt: 'Coffee Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/20260216_1810_Image-Generation_remix_01khkcj3ekenhvj8nwj3knhf2e-1024x683.png', link: 'https://faliving.ae/product-category/coffee-tables/', alt: 'Coffee Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/20260216_1857_Table-with-Chairs_remix_01khkf9bhdfd997fh5x9xxp9av-1024x683.png', link: 'https://faliving.ae/product-category/console-tables/', alt: 'Console Table' },
    { src: 'https://faliving.ae/wp-content/uploads/2026/02/dining-table-rounded-1024x683.png', link: 'https://faliving.ae/product-category/console-tables/', alt: 'Console Table' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/rKtlDVk3sr0WR8oeR0hG.webp', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Bathroom Concept' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/XuS0uGylENXz6BxSB51h.webp', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Bathroom Concept' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/wkGwspqRWWp4tF7ga6g6.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Bathroom Concept' },
];

const furnitureSlides = [
    { src: 'https://capitalbaths.com/public/storage/products/December2025/X5BauE76GGs1FHTocDbp.webp', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/HhIpkrhp9seIdhGFTDxq.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/nJEyvGow1n0gWvdDyKqE.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/L2fQBu6QZuBGlyzdkL8K.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/August2025/d9tghVbq6cfrGtmG6cBV.jpg', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/August2025/eolR1HthsZXKJrLLBX0S.jpg', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/August2025/M7jRwh0J8olkmN2FxXJq.jpg', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/rKtlDVk3sr0WR8oeR0hG.webp', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/XuS0uGylENXz6BxSB51h.webp', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/wkGwspqRWWp4tF7ga6g6.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Premium Product' },
];

const factorySlides = [
    { src: '/images/factiory6.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory1.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory2.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory3.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory4.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory8.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factory5.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
    { src: '/images/factry7.png', link: 'https://capitalbaths.com/concepts/Bathroom/bathroom-concepts', alt: 'Factory Production' },
];

export default function HomePage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'iTOPS Italia Ceramica',
        description: 'Premium porcelain counters and surfaces manufacturing in Ajman, UAE.',
        address: { '@type': 'PostalAddress', streetAddress: 'Al Jurf Industrial Area', addressLocality: 'Ajman', addressCountry: 'AE' },
        telephone: '+971558185002',
        email: 'info@itopsceramics.com',
        url: 'https://itopsceramics.com',
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <HeroSlider />

            {/* About Section */}
            <section className="about" id="about">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content">
                            <div className="section-label"><span>Our Story</span></div>
                            <h2 className="section-title">Crafting premium surfaces with <span>precision and innovation</span></h2>
                            <p className="about-text">At iTOPS Ceramics, we specialize in engineered porcelain surfaces designed to elevate modern interiors. From kitchen countertops to bathroom vanities and custom furniture pieces, every project we deliver reflects quality, precision, and craftsmanship.</p>
                            <p className="about-text">With our in house fabrication facility and advanced cutting technology, we guarantee flawless finishing and durable surfaces built to withstand daily use. Our team ensures strict quality control at every stage from material selection to fabrication to final installation.</p>
                            <p className="about-text">Backed by years of experience and a passion for excellence, we proudly serve clients across the UAE with fast, reliable delivery using our dedicated fleet of six company vans. Whether it&apos;s a residential upgrade or a full scale commercial fit out, we transform ideas into beautiful, long lasting surfaces.</p>
                            <div className="about-features">
                                <div className="about-feature">
                                    <div className="about-feature-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div>
                                    <div><h4>Porcelain</h4><p>Specialized Expertise in Porcelain Surfaces</p></div>
                                </div>
                                <div className="about-feature">
                                    <div className="about-feature-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg></div>
                                    <div><h4>Custom Fabrication</h4><p>Precision cutting &amp; finishing</p></div>
                                </div>
                                <div className="about-feature">
                                    <div className="about-feature-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg></div>
                                    <div><h4>UAE Delivery</h4><p>All Emirates covered</p></div>
                                </div>
                                <div className="about-feature">
                                    <div className="about-feature-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
                                    <div><h4>Since 2016</h4><p>Years of excellence</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="about-images">
                            <div className="about-img"><img src="/images/factiory6.png" alt="Factory Interior" /></div>
                            <div className="about-img"><img src="https://capitalbaths.com/public/storage/products/October2025/wkGwspqRWWp4tF7ga6g6.png" alt="Factory Interior" /></div>
                            <div className="about-img"><img src="https://capitalbaths.com/public/storage/products/December2025/X5BauE76GGs1FHTocDbp.webp" alt="Porcelain Surface" /></div>
                            <div className="about-badge">
                                <div className="about-badge-number">9+</div>
                                <div className="about-badge-text">Years Experience</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services" id="services">
                <div className="container">
                    <div className="services-header">
                        <div className="section-label"><span>What We Do</span></div>
                        <h2 className="section-title">Our <span>Services</span></h2>
                        <p className="services-text">From concept to completion, we deliver comprehensive porcelain manufacturing solutions tailored to your unique requirements.</p>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg></div>
                            <h3>Quality Materials</h3>
                            <p>Engineered porcelain counters and surfaces manufactured with strict quality assurance standards, ensuring durability and aesthetic excellence in every piece.</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></div>
                            <h3>Custom Fabrication</h3>
                            <p>Precision cutting and finishing tailored to bathrooms, kitchens, and commercial spaces. Every project receives bespoke attention to meet exact specifications.</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg></div>
                            <h3>UAE Delivery</h3>
                            <p>Reliable logistics and professional installation services across all Emirates. From our Ajman facility to your location with care and precision.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Materials Section */}
            <section className="materials" id="materials">
                <div className="container">
                    <div className="section-label"><span>Premium Selection</span></div>
                    <h2 className="section-title">Our <span>Materials</span> &amp; Products</h2>
                    <div className="materials-intro">
                        <p>We work with the finest materials to create stunning surfaces and furniture pieces. From premium porcelain slabs to elegant quartz and innovative microcement, every material is selected for its quality and beauty.</p>
                    </div>
                    <div className="materials-category">
                        <h3 className="materials-category-title">Surface Materials</h3>
                        <div className="materials-grid">
                            {[
                                { img: 'https://capitalbaths.com/public/storage/kitchens/August2025/0OXPpEBKqUueMBLR21bh.jpg', name: 'Porcelain Slabs', desc: 'Large format engineered surfaces', link: 'https://capitalbaths.com/material/slab' },
                                { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbpUjR4-lmRsRWS5Y2p68oMOwlo56FcfEw6A&s', name: 'Porcelain Tiles', desc: 'Premium ceramic tilework', link: 'https://capitalbaths.com/material/tile' },
                                { img: 'https://marble.com/uploads/materials/101/1280X720/marble_Calacatta-Borghini_LHOcwv5aOZW3cKeSct8X.jpg', name: 'Marble', desc: 'Premium Marble Surfaces', link: 'https://capitalbaths.com/material/tile' },
                                { img: 'https://rikett.net/wp-content/uploads/2021/02/AdobeStock_131547328-scaled.jpeg', name: 'Quartz', desc: 'Engineered stone surfaces', link: 'https://capitalbaths.com/material/slab' },
                                { img: 'https://duraamen.ae/wp-content/uploads/2024/05/What-Is-Microcement-Made-Of.jpg', name: 'Microcement', desc: 'Seamless modern finishes', link: 'https://capitalbaths.com/material/tile' },
                                { img: 'https://images.pexels.com/photos/172296/pexels-photo-172296.jpeg', name: 'Wood', desc: 'Premium wood textures', link: 'https://capitalbaths.com/material/tile' },
                            ].map((m, i) => (
                                <div key={i} className="material-card">
                                    <div className="material-image"><a href={m.link} target="_blank" rel="noopener noreferrer"><img src={m.img} alt={m.name} /></a></div>
                                    <div className="material-content"><h4>{m.name}</h4><p>{m.desc}</p></div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <SwiperCarousel slides={countertopSlides} delay={3500} />

                    <div className="materials-category">
                        <h3 className="materials-category-title">Custom Furniture &amp; Joinery</h3>
                        <div className="furniture-grid">
                            {[
                                { icon: <><rect x="2" y="7" width="20" height="4" rx="1"></rect><rect x="4" y="11" width="2" height="9"></rect><rect x="18" y="11" width="2" height="9"></rect></>, name: 'Dining Tables' },
                                { icon: <><rect x="2" y="8" width="20" height="4" rx="1"></rect><rect x="3" y="12" width="2" height="8"></rect><rect x="19" y="12" width="2" height="8"></rect></>, name: 'Coffee Tables' },
                                { icon: <><rect x="2" y="8" width="20" height="4" rx="1"></rect><rect x="3" y="12" width="2" height="8"></rect><rect x="19" y="12" width="2" height="8"></rect></>, name: 'Console Tables' },
                                { icon: <><rect x="2" y="4" width="20" height="16" rx="2"></rect><rect x="6" y="8" width="12" height="8" rx="1"></rect></>, name: 'TV Units' },
                                { icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></>, name: 'Closets' },
                                { icon: <><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></>, name: 'Custom Joinery' },
                            ].map((f, i) => (
                                <div key={i} className="furniture-card">
                                    <div className="furniture-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{f.icon}</svg></div>
                                    <h4>{f.name}</h4>
                                </div>
                            ))}
                        </div>
                        <SwiperCarousel slides={tableSlides} delay={3500} />
                    </div>
                </div>
            </section>

            {/* Premium Products Carousel */}
            <section className="factory-carousel">
                <div className="container">
                    <div className="section-label"><span>Our Factory</span></div>
                    <h2 className="section-title">Our <span>Premium Products</span></h2>
                    <SwiperCarousel slides={furnitureSlides} delay={3500} />
                </div>
            </section>

            {/* Factory Carousel */}
            <section className="factory-carousel">
                <div className="container">
                    <div className="section-label"><span>Our Factory</span></div>
                    <h2 className="section-title">Inside <span>Production &amp; Installation</span></h2>
                    <SwiperCarousel slides={factorySlides} delay={3000} />
                </div>
            </section>

            <GalleryGrid />
            <PortfolioGrid />

            {/* Fleet Section */}
            <section className="fleet" id="fleet">
                <div className="container">
                    <div className="fleet-grid">
                        <div className="fleet-content">
                            <div className="section-label"><span>Logistics &amp; Delivery</span></div>
                            <h2 className="section-title">Our <span>Fleet</span></h2>
                            <p className="about-text">With our dedicated fleet of 6 professional delivery vans, we ensure your custom counters, furniture, and surfaces reach you safely and on time. Our experienced team handles every piece with the utmost care, from our Ajman factory to your doorstep across all Emirates.</p>
                            <div className="fleet-features">
                                {[
                                    { icon: <><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></>, title: 'On-Time Delivery', desc: 'Reliable scheduling' },
                                    { icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></>, title: 'Safe Handling', desc: 'Protected transport' },
                                    { icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></>, title: 'UAE Wide', desc: 'All Emirates covered' },
                                    { icon: <><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></>, title: 'Pro Installation', desc: 'Expert fitting service' },
                                ].map((f, i) => (
                                    <div key={i} className="fleet-feature">
                                        <div className="fleet-feature-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{f.icon}</svg></div>
                                        <div><h4>{f.title}</h4><p>{f.desc}</p></div>
                                    </div>
                                ))}
                            </div>
                            <div className="italian-stripe"><span></span><span></span><span></span></div>
                        </div>
                        <div className="fleet-image">
                            <img src="/images/van.png" alt="iTOPS Delivery Van" />
                            <div className="fleet-badge">
                                <div className="fleet-badge-number">6</div>
                                <div className="fleet-badge-text">Vans</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Location Section */}
            <section className="location" id="location">
                <div className="container">
                    <div className="location-grid">
                        <div className="location-content">
                            <div className="section-label"><span>Visit Us</span></div>
                            <h2 className="section-title">Factory <span>Location</span></h2>
                            <div className="location-info">
                                <div className="location-item">
                                    <div className="location-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div>
                                    <div><h4>Address</h4><p>Al Italiya ceramic tiles &amp; sanitary ware manufacturing LLC<br />Al Jurf Industrial Area, Ajman, United Arab Emirates</p></div>
                                </div>
                                <div className="location-item">
                                    <div className="location-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>
                                    <div><h4>Phone</h4><p>+971 558185002</p></div>
                                </div>
                                <div className="location-item">
                                    <div className="location-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>
                                    <div><h4>Email</h4><p>info@itopsceramics.com</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="location-map">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9129.93515958267!2d55.521398!3d25.432212000000003!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5f9f44e0b0925%3A0x8042b899e844b7ed!2sAl%20Italiya%20ceramic%20tiles%20%26%20sanitary%20ware%20manufacturing%20LLC!5e1!3m2!1sen!2sae!4v1765447851188!5m2!1sen!2sae" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta" id="contact">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Project?</h2>
                        <p>Get in touch with our team to discuss your custom porcelain requirements. From design to delivery, we&apos;re here to help.</p>
                        <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn" aria-label="Contact us on WhatsApp">
                            Contact Us
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
