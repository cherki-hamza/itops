import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" className="logo">
                            <img src="/images/itops-logo.png" alt="iTOPS Italia Ceramica" />
                        </Link>
                        <p>Premium porcelain manufacturing facility in Ajman, UAE. Part of the Capital Baths and Laveso family, crafting excellence in every surface since 2016.</p>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/portfolio">Portfolio</Link></li>
                            <li><Link href="/materials">Materials</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-title">Our Brands</h4>
                        <ul className="footer-links">
                            <li><a href="https://capitalbaths.com" target="_blank" rel="noopener noreferrer">Capital Baths</a></li>
                            <li><a href="https://capitalbaths.com" target="_blank" rel="noopener noreferrer">Laveso The Art</a></li>
                            <li><a href="https://faliving.ae/" target="_blank" rel="noopener noreferrer">Future Art</a></li>
                        </ul>
                    </div>

                    <div className="footer-column footer-contact">
                        <h4 className="footer-title">Contact</h4>
                        <p>Al Jurf Industrial Area<br />Ajman, UAE</p>
                        <p>info@itopsceramics.com</p>
                        <p>+971 558185002</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">&copy; {new Date().getFullYear()} iTOPS Italia Ceramica. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="https://instagram.capitalbaths.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        </a>
                        <a href="https://www.youtube.com/@CapitalBaths" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="10" rx="2" ry="2"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>
                        </a>
                        <a href="https://www.facebook.com/Capitalbaths" aria-label="Facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
