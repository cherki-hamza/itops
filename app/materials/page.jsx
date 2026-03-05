'use client';
import { useEffect, useRef, useState } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const checkSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const zoomSvg = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>;

const materialCategories = [
    {
        id: 'porcelain-slabs', label: 'Large Format', title: 'Porcelain', titleSpan: 'Slabs', reverse: false,
        desc: 'Our flagship material. Large format porcelain slabs offer unmatched durability, low maintenance, and stunning aesthetics that rival natural stone. Perfect for countertops, islands, and feature walls.',
        features: ['Scratch Resistant', 'Heat Proof', 'Stain Proof', '3200×1600mm'],
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        galleryTitle: 'Porcelain Slabs Collection', fancyboxGroup: 'porcelain-slabs',
        gallery: [
            { href: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80', name: 'Calacatta Gold', code: 'Italian Collection' },
            { href: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&q=80', name: 'Statuario Bianco', code: 'Classic Collection' },
            { href: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80', name: 'Noir Marquina', code: 'Luxury Collection' },
            { href: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80', name: 'Emperador Dark', code: 'Warm Collection' },
            { href: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=400&q=80', name: 'Pietra Grey', code: 'Modern Collection' },
        ],
    },
    {
        id: 'porcelain-tiles', label: 'Premium Ceramic', title: 'Porcelain', titleSpan: 'Tiles', reverse: true,
        desc: 'High-quality porcelain tiles for floors, walls, and backsplashes. Available in various sizes and finishes, our tiles combine beauty with practicality for every space.',
        features: ['Water Resistant', 'Easy Clean', 'Multiple Sizes', 'Anti-Slip'],
        img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
        galleryTitle: 'Porcelain Tiles Collection', fancyboxGroup: 'porcelain-tiles',
        gallery: [
            { href: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80', src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80', name: 'Carrara Look', code: '60×60cm' },
            { href: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80', src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&q=80', name: 'Wood Effect', code: '120×20cm' },
            { href: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80', src: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&q=80', name: 'Concrete Look', code: '80×80cm' },
            { href: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&q=80', src: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=400&q=80', name: 'Hexagon Pattern', code: 'Wall Tiles' },
            { href: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80', name: 'Metro Tiles', code: '10×30cm' },
        ],
    },
    {
        id: 'marble', label: 'Natural Stone', title: 'Natural', titleSpan: 'Marble', reverse: false,
        desc: 'For those who appreciate authentic natural beauty, our marble collection offers unique patterns formed over millions of years. Each slab is a one-of-a-kind masterpiece from Italy, Spain, and beyond.',
        features: ['100% Natural', 'Unique Veining', 'Italian Origin', 'Timeless Beauty'],
        img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        galleryTitle: 'Natural Marble Collection', fancyboxGroup: 'marble',
        gallery: [
            { href: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80', name: 'Calacatta Borghini', code: 'Italian Origin' },
            { href: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80', src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80', name: 'Carrara White', code: 'Italian Classic' },
            { href: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80', src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&q=80', name: 'Nero Marquina', code: 'Spanish Origin' },
            { href: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80', src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', name: 'Arabescato', code: 'Italian Artistic' },
            { href: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&q=80', name: 'Emperador Brown', code: 'Spanish Warm' },
        ],
    },
    {
        id: 'quartz', label: 'Engineered Stone', title: 'Quartz', titleSpan: 'Surfaces', reverse: true,
        desc: 'Engineered quartz combines natural quartz crystals with advanced polymers for consistent patterns and exceptional durability. The perfect balance of beauty and practicality.',
        features: ['Non-Porous', 'Consistent Pattern', 'Low Maintenance', '15yr Warranty'],
        img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
        galleryTitle: 'Quartz Collection', fancyboxGroup: 'quartz',
        gallery: [
            { href: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80', name: 'Arctic White', code: 'Pure Collection' },
            { href: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&q=80', src: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&q=80', name: 'Grey Mist', code: 'Urban Collection' },
            { href: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80', src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80', name: 'Charcoal Blend', code: 'Dark Collection' },
            { href: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80', name: 'Calacatta Quartz', code: 'Marble Look' },
            { href: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&q=80', name: 'Cream Delight', code: 'Warm Collection' },
        ],
    },
    {
        id: 'microcement', label: 'Seamless Finish', title: '', titleSpan: 'Microcement', titleAfter: ' Surfaces', reverse: false,
        desc: 'Create seamless, modern surfaces with our microcement applications. Perfect for contemporary designs with industrial aesthetics. Applied in thin layers over existing surfaces.',
        features: ['Seamless Finish', '2-3mm Thick', 'Waterproof', 'Custom Colors'],
        img: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
        galleryTitle: 'Microcement Collection', fancyboxGroup: 'microcement',
        gallery: [
            { href: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=400&q=80', name: 'Natural Grey', code: 'Industrial' },
            { href: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80', name: 'Pure White', code: 'Minimal' },
            { href: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80', name: 'Warm Taupe', code: 'Earth Tones' },
            { href: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80', src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&q=80', name: 'Anthracite', code: 'Dark' },
            { href: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80', src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80', name: 'Sand Beige', code: 'Warm' },
        ],
    },
];

const applications = [
    { title: 'Kitchen Countertops', desc: 'Islands, worktops & backsplashes', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line></svg> },
    { title: 'Bathroom Vanities', desc: 'Vanities & integrated basins', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg> },
    { title: 'Custom Furniture', desc: 'Tables, TV units & consoles', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="4" rx="1"></rect><rect x="4" y="11" width="2" height="9"></rect><rect x="18" y="11" width="2" height="9"></rect></svg> },
    { title: 'Commercial Projects', desc: 'Hotels, restaurants & offices', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80', icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg> },
];

export default function MaterialsPage() {
    const containerRef = useRef(null);
    const [activeNav, setActiveNav] = useState('porcelain-slabs');

    useEffect(() => {
        Fancybox.bind(containerRef.current, '[data-fancybox]', {
            Thumbs: { autoStart: true },
            animated: true,
        });

        const handleScroll = () => {
            const sections = document.querySelectorAll('.material-category');
            let current = 'porcelain-slabs';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 200;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            setActiveNav(current);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            Fancybox.destroy();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const section = document.getElementById(id);
        if (section) {
            window.scrollTo({ top: section.offsetTop - 150, behavior: 'smooth' });
        }
    };

    return (
        <div ref={containerRef}>
            {/* Page Hero */}
            <section className="page-hero" style={{ height: '60vh', minHeight: '500px' }}>
                <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80')", opacity: 0.2 }}></div>
                <div className="page-hero-content">
                    <div className="page-hero-badge"><span>Premium Selection</span></div>
                    <h1 className="page-hero-title">Our <span>Materials</span></h1>
                    <p className="page-hero-desc">Discover our curated collection of premium porcelain slabs, tiles, quartz, marble, and microcement surfaces.</p>
                </div>
                <div className="breadcrumb" style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
                    <a href="/">Home</a><span>/</span><a href="/materials" className="breadcrumb-current">Materials</a>
                </div>
            </section>

            {/* Quick Nav */}
            <nav className="material-quick-nav">
                <div className="container">
                    <div className="quick-nav-inner">
                        {materialCategories.map(cat => (
                            <a key={cat.id} href={`#${cat.id}`} className={`quick-nav-link ${activeNav === cat.id ? 'active' : ''}`} onClick={(e) => scrollToSection(e, cat.id)}>
                                {cat.id === 'porcelain-slabs' ? 'Porcelain Slabs' : cat.id === 'porcelain-tiles' ? 'Porcelain Tiles' : cat.id === 'marble' ? 'Natural Marble' : cat.id === 'quartz' ? 'Quartz' : 'Microcement'}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Overview */}
            <section className="materials-overview">
                <div className="container">
                    <div className="overview-grid">
                        <div className="overview-content">
                            <div className="section-label"><span>Quality First</span></div>
                            <h2 className="section-title">Premium Surfaces for <span>Every Project</span></h2>
                            <p>At iTOPS Italia Ceramica, we believe that exceptional projects start with exceptional materials. Our curated selection includes only the finest surfaces from renowned manufacturers worldwide.</p>
                            <p>From the timeless elegance of natural marble to the cutting-edge durability of engineered porcelain, every material is chosen for its quality, beauty, and performance.</p>
                            <div className="overview-stats">
                                <div className="overview-stat"><div className="overview-stat-number">50+</div><div className="overview-stat-label">Material Options</div></div>
                                <div className="overview-stat"><div className="overview-stat-number">5</div><div className="overview-stat-label">Categories</div></div>
                                <div className="overview-stat"><div className="overview-stat-number">25yr</div><div className="overview-stat-label">Warranty</div></div>
                                <div className="overview-stat"><div className="overview-stat-number">100%</div><div className="overview-stat-label">Quality</div></div>
                            </div>
                        </div>
                        <div className="overview-image">
                            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80" alt="Premium Materials" className="overview-image-main" />
                            <div className="overview-image-accent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Material Categories */}
            {materialCategories.map(cat => (
                <section key={cat.id} className="material-category" id={cat.id}>
                    <div className="container">
                        <div className={`category-header ${cat.reverse ? 'reverse' : ''}`}>
                            <div className="category-info">
                                <div className="section-label"><span>{cat.label}</span></div>
                                <h2>
                                    {cat.titleAfter ? <><span>{cat.titleSpan}</span>{cat.titleAfter}</> : <>{cat.title} <span>{cat.titleSpan}</span></>}
                                </h2>
                                <p>{cat.desc}</p>
                                <div className="category-features">
                                    {cat.features.map((f, i) => (
                                        <span key={i} className="category-feature">{checkSvg} {f}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="category-image">
                                <img src={cat.img} alt={cat.titleSpan} />
                                <div className="category-image-overlay"></div>
                            </div>
                        </div>
                        <div className="gallery-section">
                            <h4 className="gallery-title">{cat.galleryTitle}</h4>
                            <div className="gallery-grid">
                                {cat.gallery.map((item, i) => (
                                    <a key={i} href={item.href} className="gallery-item" data-fancybox={cat.fancyboxGroup} data-caption={`${item.name} - ${item.code}`}>
                                        <img src={item.src} alt={item.name} />
                                        <div className="gallery-item-overlay">
                                            <span className="gallery-item-name">{item.name}</span>
                                            <span className="gallery-item-code">{item.code}</span>
                                        </div>
                                        <div className="gallery-item-zoom">{zoomSvg}</div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* Applications */}
            <section className="applications">
                <div className="container">
                    <div className="applications-header">
                        <div className="section-label"><span>Applications</span></div>
                        <h2 className="section-title">Where to <span>Use</span></h2>
                        <p>Our materials can be fabricated for a wide range of applications, from residential kitchens to commercial projects.</p>
                    </div>
                    <div className="applications-grid">
                        {applications.map((app, i) => (
                            <div key={i} className="application-card">
                                <div className="application-card-bg" style={{ backgroundImage: `url('${app.img}')` }}></div>
                                <div className="application-card-overlay"></div>
                                <div className="application-card-content">
                                    <div className="application-card-icon">{app.icon}</div>
                                    <h4 className="application-card-title">{app.title}</h4>
                                    <p className="application-card-desc">{app.desc}</p>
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
                        <h2>Need Help Choosing Materials?</h2>
                        <p>Our experts are here to help you select the perfect material for your project. Contact us for a free consultation.</p>
                        <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn">Contact Us on WhatsApp <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
                    </div>
                </div>
            </section>
        </div>
    );
}
