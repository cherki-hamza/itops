'use client';
import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function SwiperCarousel({ slides, slidesPerView = 5, spaceBetween = 16, delay = 3000 }) {
    return (
        <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            speed={800}
            spaceBetween={spaceBetween}
            grabCursor={true}
            slidesPerView={slidesPerView}
            navigation={true}
            autoplay={{ delay, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{
                0: { slidesPerView: 1.4 },
                480: { slidesPerView: 2.2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: slidesPerView },
            }}
        >
            {slides.map((slide, i) => (
                <SwiperSlide key={i}>
                    <a href={slide.link} target="_blank" rel="noopener noreferrer" aria-label={slide.alt || 'View'}>
                        <img src={slide.src} alt={slide.alt || ''} />
                    </a>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
