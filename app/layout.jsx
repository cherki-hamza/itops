import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-cormorant',
    display: 'swap',
});

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-montserrat',
    display: 'swap',
});

export const metadata = {
    metadataBase: new URL('https://itopsceramics.com'),
    title: {
        default: 'iTOPS Italia Ceramica | Premium Porcelain Manufacturing UAE',
        template: '%s | iTOPS Italia Ceramica',
    },
    description: 'iTOPS Italia Ceramica - Premium porcelain counters and surfaces manufacturing in Ajman, UAE. Part of Capital Baths & Laveso family.',
    keywords: ['porcelain counters', 'porcelain manufacturing', 'kitchen countertops', 'bathroom vanities', 'porcelain manufacturing UAE', 'porcelain manufacturing Ajman', 'iTOPS', 'ceramics', 'porcelain manufacturing dubai', 'porcelain manufacturing sharjah', 'porcelain manufacturing abu dhabi'],
    openGraph: {
        type: 'website',
        locale: 'en_AE',
        siteName: 'iTOPS Italia Ceramica',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
            <body>
                <Preloader />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
