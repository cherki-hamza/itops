'use client';
import { useEffect } from 'react';

export default function Preloader() {
    useEffect(() => {
        const timer = setTimeout(() => {
            document.querySelector('.preloader')?.classList.add('hidden');
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="preloader">
            <div className="preloader-content">
                <div className="preloader-logo">iTOPS</div>
                <div className="preloader-bar"></div>
            </div>
        </div>
    );
}
