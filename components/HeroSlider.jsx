'use client';
import { useState, useEffect, useCallback } from 'react';

const slides = [
    { bg: 'https://ultrastones.com/wp-content/uploads/2024/05/Kaolin-Macchia-Vecchia-scaled.webp' },
    { bg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80' },
    { bg: 'https://www.bobvila.com/wp-content/uploads/2013/07/iStock-944867996-basics-of-bathroom-design-photo-of-bathroom-and-sketch.jpg?quality=85' },
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    const goTo = useCallback((i) => {
        let idx = i;
        if (idx >= slides.length) idx = 0;
        if (idx < 0) idx = slides.length - 1;
        setCurrent(idx);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => goTo(current + 1), 6000);
        return () => clearInterval(interval);
    }, [current, goTo]);

    return (
        <section className="hero">
            <div className="hero-slider">
                {slides.map((s, i) => (
                    <div key={i} className={`hero-slide${i === current ? ' active' : ''}`}>
                        <div className="hero-slide-bg" style={{ backgroundImage: `url('${s.bg}')` }}></div>
                        <div className="hero-slide-overlay"></div>
                    </div>
                ))}
            </div>

            <div className="hero-content">
                <div className="hero-badge"><span>Premium Manufacturing</span></div>
                <h1 className="hero-title">Premium Engineered <span>Porcelain Counters &amp; Countertops</span></h1>
                <p className="hero-desc">Premium porcelain counters, slabs, and kitchen countertops engineered for durability and precision. Custom fabricated in our UAE factory to fit any design with clean finishes.</p>
                <div className="hero-buttons">
                    <a href="#portfolio" className="btn btn-primary">
                        View Our Work
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </a>
                    <a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Get a Quote</a>
                </div>
            </div>

            <div className="slider-controls">
                {slides.map((_, i) => (
                    <div key={i} className={`slider-dot${i === current ? ' active' : ''}`} onClick={() => goTo(i)}></div>
                ))}
            </div>

            <div className="slider-arrows">
                <button className="slider-arrow prev" onClick={() => goTo(current - 1)}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                </button>
                <button className="slider-arrow next" onClick={() => goTo(current + 1)}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>

            <div className="scroll-indicator">
                <div className="scroll-line"></div>
                <span className="scroll-text">Scroll</span>
            </div>
        </section>
    );
}
