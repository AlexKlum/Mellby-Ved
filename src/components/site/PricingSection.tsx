import { Check, Phone, Zap } from 'lucide-react';
import { deliveryOptions, pricingCards } from '../../content/siteContent';
import FadeIn from '../ui/FadeIn';

const getPricingCardClasses = (featured: boolean): string => {
    const base = 'bg-surface-card-color rounded-2xl shadow-lg shadow-black/10 overflow-hidden flex flex-col h-full transition-all duration-300';
    if (featured) {
        return `${base} border-2 border-brand-orange relative transform md:-translate-y-4 hover:-translate-y-6 hover:shadow-2xl`;
    }
    return `${base} border border-surface-border-color hover:-translate-y-2 hover:shadow-xl`;
};

export default function PricingSection() {
    return (
        <section id="vedpriser" className="py-section-y bg-surface-mid-color">
            <div className="max-w-content-lg mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">Vedpriser</h2>
                    <p className="text-ink-warm max-w-2xl mx-auto text-lg leading-relaxed">
                        Vi erbjuder ved i olika förpackningar. Kontakta oss för aktuella priser och tillgänglighet.
                    </p>
                </FadeIn>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {pricingCards.map((card, i) => (
                        <FadeIn key={card.title} delay={0.1 + i * 0.1}>
                            <div className={getPricingCardClasses(card.featured)}>
                                {card.featured && (
                                    <div className="absolute top-4 right-4 bg-brand-orange-dim text-contrast-white text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                        <Zap size={12} /> Populär
                                    </div>
                                )}
                                <div className={`text-contrast-white p-8 text-center ${card.featured ? 'bg-brand-green-dark pt-12' : 'bg-brand-green'}`}>
                                    <h3 className="text-xl font-serif font-bold mb-2">{card.title}</h3>
                                    <p className="text-success-text-color text-sm">{card.subtitle}</p>
                                </div>
                                <div className="p-8 flex-grow flex flex-col">
                                    <div className="text-center mb-8">
                                        <span className="text-2xl font-bold text-brand-brown">{card.price}</span>
                                    </div>
                                    <div className="mb-8 flex-grow flex justify-center">
                                        <ul className="space-y-4 w-fit -ml-3">
                                            {card.checklistItems.map((item) => (
                                                <li key={item} className="flex items-start gap-3 text-ink-warm text-base leading-relaxed">
                                                    <div className="bg-success-soft-color text-brand-green rounded-full p-1 mt-1 shadow-sm"><Check size={14} /></div>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.4}>
                    <div className="bg-surface-card-color rounded-2xl shadow-2xl shadow-black/10 p-10 border border-surface-border-color text-center max-w-content-sm mx-auto">
                        <h3 className="text-3xl font-serif font-bold text-brand-brown mb-8 tracking-tight">Leverans & Hämtning</h3>
                        <div className="grid md:grid-cols-3 gap-4 mb-8">
                            {deliveryOptions.map((option) => (
                                <div key={option.title} className="bg-surface-mid-color p-6 rounded-2xl border border-surface-border-color shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                    <h4 className="font-bold text-brand-brown mb-1">{option.title}</h4>
                                    <p className="text-base text-muted">{option.text}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-ink-warm mb-8 leading-relaxed">Leverans med lastbil som kan tippa eller lyfta av veden med kran</p>
                        <a href="tel:+46709707816" className="bg-brand-green hover:bg-brand-green-dark text-contrast-white px-8 py-4 rounded-full font-medium inline-flex items-center gap-2 shadow-lg transition-all hover:shadow-green-glow">
                            <Phone size={20} />
                            <span>Ring för offert: 0709-707 816</span>
                        </a>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
