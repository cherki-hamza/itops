'use client';
import { useEffect } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const galleryImages = [
    { src: 'https://capitalbaths.com/public/storage/products/December2025/X5BauE76GGs1FHTocDbp.webp', alt: 'Shower installation' },
    { src: '/images/bathroom8.jpeg', alt: 'Bathroom counter' },
    { src: '/images/bathroom2.jpeg', alt: 'Bathroom design' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/XuS0uGylENXz6BxSB51h.webp', alt: 'Product showcase' },
    { src: 'https://capitalbaths.com/public/storage/products/October2025/wkGwspqRWWp4tF7ga6g6.png', alt: 'Product showcase' },
    { src: '/images/kitchen2.jpeg', alt: 'Kitchen project' },
    { src: '/images/kitchen4.jpeg', alt: 'Kitchen installation' },
    { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80', alt: 'Shower installation' },
];

export default function GalleryGrid() {
    useEffect(() => {
        Fancybox.bind('[data-fancybox="shower-gallery"]', {
            animated: true,
            showClass: 'fancybox-fadeIn',
            hideClass: 'fancybox-fadeOut',
            Thumbs: { type: 'classic' },
        });
        return () => Fancybox.destroy();
    }, []);

    return (
        <section style={{ marginTop: '20px' }} className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <div className="section-label"><span>Gallery</span></div>
                    <h2 className="section-title">Our Gallery</h2>
                </div>
                <div className="gallery-grid">
                    {galleryImages.map((img, i) => (
                        <a key={i} href={img.src} className="gallery-item" data-fancybox="shower-gallery">
                            <img src={img.src} alt={img.alt} />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
