'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 100);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-container">
                <Link href="/" className="logo">
                    <img src="/images/itops-logo.png" alt="iTOPS Italia Ceramica" />
                </Link>

                <ul className={`nav-links${menuOpen ? ' active' : ''}`}>
                    <li><Link href="/about" onClick={closeMenu}>About</Link></li>
                    <li><Link href="/services" onClick={closeMenu}>Services</Link></li>
                    <li><Link href="/portfolio" onClick={closeMenu}>Portfolio</Link></li>
                    <li><Link href="/materials" onClick={closeMenu}>Materials</Link></li>
                    <li><Link href="/#fleet" onClick={closeMenu}>Operations &amp; Logistics</Link></li>
                    <li><Link href="/contact" onClick={closeMenu}>Contact</Link></li>
                </ul>
                <ul className="nav-links">
                    <li><a href="https://wa.me/971558185002" target="_blank" rel="noopener noreferrer" className="nav-cta">Get Quote</a></li>
                </ul>
                <button className={`menu-toggle${menuOpen ? ' active' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </nav>
    );
}
