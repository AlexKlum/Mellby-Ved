import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { contactInfo, heroContent, heroImages } from '../../content/siteContent';

const heroImageAlts = [
    'Staplad kvalitetsved redo för leverans hos Mellby Ved',
    'Vedproduktion och hantering av kvalitetsved hos Mellby Ved',
    'Närbild av torr ved för uppvärmning',
    'Leveransklar ved i Skaraborg',
    'Trädfällning och vedhantering i arbete'
];

interface HeroSectionProps {
    currentHeroImage: number;
    onSelectImage: (index: number) => void;
}

export default function HeroSection({ currentHeroImage, onSelectImage }: HeroSectionProps) {
    return (
        <section id="start" className="relative h-[600px] flex items-center justify-center overflow-hidden bg-surface-soft-color">
            <div className="absolute inset-0 z-0">
                {heroImages.map((src, index) => (
                    <motion.img
                        key={src}
                        src={src}
                        alt={heroImageAlts[index] ?? 'Mellby Ved'}
                        className="absolute inset-0 w-full h-full object-cover drop-shadow-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: currentHeroImage === index ? 1 : 0 }}
                        transition={{ duration: 1 }}
                    />
                ))}
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="relative z-10 text-center text-contrast-white px-4">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-6xl font-serif font-bold mb-4 tracking-tight drop-shadow-xl"
                >
                    {heroContent.heading}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl mb-8 font-light tracking-wide drop-shadow-md"
                >
                    {heroContent.subtitle}
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                    <a
                        href={contactInfo.phoneHref}
                        className="bg-brand-orange hover:brightness-95 text-contrast-white px-8 py-4 rounded-full font-medium inline-flex items-center gap-2 shadow-lg transition-all hover:shadow-orange-glow"
                    >
                        <Phone size={20} />
                        <span>Kontakta oss för offert</span>
                    </a>
                    <a
                        href="#karta"
                        className="rounded-full border border-white/70 bg-white/10 px-8 py-4 font-medium text-contrast-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                        Se kontaktuppgifter
                    </a>
                </motion.div>
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-10">
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => onSelectImage(index)}
                        className={`w-3 h-3 rounded-full transition-colors shadow-sm ${currentHeroImage === index ? 'bg-contrast-white' : 'bg-white/50 hover:bg-white/80'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contrast-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/20`}
                        aria-label={`Växla till bild ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
