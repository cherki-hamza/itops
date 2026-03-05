'use client';
import { useState, useEffect } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const portfolioItems = [
    { src: '/images/bathroom9.jpeg', category: 'counters', label: 'Counters', title: 'Luxury Bathroom Counter' },
    { src: '/images/bathroom1.jpeg', category: 'counters', label: 'Vanities', title: 'Modern Vanity Design' },
    { src: '/images/kitchen1.jpeg', category: 'kitchens', label: 'Kitchens', title: 'Premium Kitchen Island' },
    { src: '/images/kitchen4.jpeg', category: 'kitchens', label: 'Commercial', title: 'Hotel Reception Counter' },
    { src: '/images/bathroom6.jpeg', category: 'vanities', label: 'Vanities', title: 'Double Vanity Setup' },
    { src: '/images/bathroom8.jpeg', category: 'vanities', label: 'Counters', title: 'Marble Effect Counter' },
    { src: '/images/kitchen2.jpeg', category: 'kitchens', label: 'Kitchens', title: 'Contemporary Kitchen' },
    { src: '/images/bathroom7.jpeg', category: 'commercial', label: 'Commercial', title: 'Restaurant Bar Counter' },
    { src: '/images/bathroom4.jpeg', category: 'commercial', label: 'Works', title: 'Our Works' },
];

const tabs = [
    { filter: 'all', label: 'All Projects' },
    { filter: 'counters', label: 'Counters' },
    { filter: 'vanities', label: 'Vanities' },
    { filter: 'kitchens', label: 'Kitchens' },
    { filter: 'commercial', label: 'Bathroom Concepts' },
];

export default function PortfolioGrid() {
    const [activeFilter, setActiveFilter] = useState('all');

    useEffect(() => {
        Fancybox.bind('[data-fancybox="gallery"]', {
            Thumbs: { autoStart: true },
            animated: true,
            showClass: 'fancybox-fadeIn',
            hideClass: 'fancybox-fadeOut',
        });
        return () => Fancybox.destroy();
    }, []);

    const filtered = activeFilter === 'all' ? portfolioItems : portfolioItems.filter(it => it.category === activeFilter);

    return (
        <section className="portfolio" id="portfolio">
            <div className="container">
                <div className="portfolio-header">
                    <div>
                        <div className="section-label"><span>Projects</span></div>
                        <h2 className="section-title">Our <span>Work Projects</span></h2>
                    </div>
                    <div className="portfolio-tabs">
                        {tabs.map(t => (
                            <button key={t.filter} className={`portfolio-tab${activeFilter === t.filter ? ' active' : ''}`} onClick={() => setActiveFilter(t.filter)}>{t.label}</button>
                        ))}
                    </div>
                </div>
                <div className="portfolio-grid">
                    {filtered.map((item, i) => (
                        <a key={i} href={item.src} className="portfolio-item show" data-fancybox="gallery" data-caption={item.title}>
                            <img src={item.src} alt={item.title} />
                            <div className="portfolio-overlay">
                                <span>{item.label}</span>
                                <h4>{item.title}</h4>
                            </div>
                            <div className="portfolio-zoom">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
