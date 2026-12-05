import { ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { galleryImages } from '../../content/siteContent';
import FadeIn from '../ui/FadeIn';

const galleryContent = {
    heading: 'Bildgalleri',
    subtitle: 'Några bilder från vårt arbete med vedproduktion och trädfällning'
};

export default function GallerySection() {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const lightboxRef = useRef<HTMLDivElement | null>(null);

    // The gallery uses a lightbox for full-screen viewing and supports keyboard navigation.

    useEffect(() => {
        if (lightboxIndex === null) return;

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowRight') setLightboxIndex((i) => (i !== null ? (i + 1) % galleryImages.length : null));
            if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
        };

        window.addEventListener('keydown', handleKey);
        lightboxRef.current?.querySelector<HTMLElement>('[data-lightbox-content]')?.focus();
        return () => window.removeEventListener('keydown', handleKey);
    }, [lightboxIndex]);

    return (
        <section id="bildgalleri" className="py-section-y bg-surface-light-color">
            <div className="max-w-content-lg mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">{galleryContent.heading}</h2>
                    <p className="text-ink-warm text-lg leading-relaxed">
                        {galleryContent.subtitle}
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {galleryImages.map((src, i) => (
                        <FadeIn key={src} delay={i * 0.1}>
                            <button
                                onClick={() => setLightboxIndex(i)}
                                className="w-full aspect-square rounded-2xl overflow-hidden shadow-lg shadow-black/10 border border-surface-border-color transition-all duration-300 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-green"
                                aria-label={`Öppna bild ${i + 1} i helskärm`}
                            >
                                <img src={src} alt={`Galleri bild ${i + 1}: exempel från arbete med vedproduktion eller trädfällning`} className="w-full h-full object-cover drop-shadow-sm" />
                            </button>
                        </FadeIn>
                    ))}
                </div>

                {lightboxIndex !== null && (
                    <div ref={lightboxRef} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setLightboxIndex(null)} role="dialog" aria-modal="true" aria-label="Bildvisning i helskärm">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
                            }}
                            className="absolute left-4 md:left-8 text-contrast-white bg-white/10 hover:bg-white/25 rounded-full p-3 shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contrast-white"
                            aria-label="Föregående bild"
                        >
                            <ChevronRight size={28} className="rotate-180" />
                        </button>

                        <img
                            src={galleryImages[lightboxIndex]}
                            alt={`Galleri bild ${lightboxIndex + 1}: exempel från arbete med vedproduktion eller trädfällning`}
                            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl outline-none"
                            onClick={(e) => e.stopPropagation()}
                            tabIndex={0}
                            data-lightbox-content
                        />

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
                            }}
                            className="absolute right-4 md:right-8 text-contrast-white bg-white/10 hover:bg-white/25 rounded-full p-3 shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contrast-white"
                            aria-label="Nästa bild"
                        >
                            <ChevronRight size={28} />
                        </button>

                        <button
                            onClick={() => setLightboxIndex(null)}
                            className="absolute top-4 right-4 text-contrast-white bg-white/10 hover:bg-white/25 rounded-full p-2 shadow-lg transition-colors text-sm font-medium px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contrast-white"
                            aria-label="Stäng bildvisning"
                        >
                            ✕
                        </button>

                        <div className="absolute bottom-4 text-white/60 text-sm">
                            {lightboxIndex + 1} / {galleryImages.length}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
