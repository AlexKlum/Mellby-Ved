import { Leaf, Ruler, Truck } from 'lucide-react';
import FadeIn from '../ui/FadeIn';
import IconFeatureCard from '../ui/IconFeatureCard';

const benefitsIntro = {
    title: 'Vedeldning är ett bra val för många',
    text: 'För många hushåll är vedeldning ett enkelt och pålitligt sätt att få värme, särskilt när det finns behov av både värme och en mysig kaminstämning.'
};

const benefitCards = [
    {
        icon: Ruler,
        title: 'Vedlängder',
        description: 'Veden är kluven i 30 cm och 50 cm längder. All ved vi säljer är garanterat torr.'
    },
    {
        icon: Truck,
        title: 'Flexibel leverans',
        description: 'Vedlår med täckpresenning, 1,5m³ storsäck eller lösved. Hämta själv, låna släpvagn eller beställ hemleverans.'
    },
    {
        icon: Leaf,
        title: 'Miljömedveten produktion',
        description: 'Alla våra maskiner drivs med biobränslen eller el.'
    }
];

export default function BenefitsSection() {
    return (
        <section className="py-section-y bg-surface-light-color">
            <div className="max-w-content-lg mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">{benefitsIntro.title}</h2>
                    <p className="text-ink-warm max-w-2xl mx-auto text-lg leading-relaxed">{benefitsIntro.text}</p>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <FadeIn direction="right">
                        <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/10 h-64 border border-surface-border-color transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <img src="/images/vedlar.jpg" alt="Vedlar" className="w-full h-full object-cover shadow-md" />
                        </div>
                    </FadeIn>

                    <div className="space-y-6">
                        {benefitCards.map((card, i) => (
                            <FadeIn key={card.title} delay={0.1 + i * 0.1} direction="left">
                                <IconFeatureCard icon={card.icon} title={card.title} description={<p>{card.description}</p>} />
                            </FadeIn>
                        ))}
                    </div>
                </div>

                <FadeIn delay={0.4}>
                    <div className="bg-surface-mid-color border border-surface-border-color p-8 rounded-2xl text-center max-w-content-sm mx-auto shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                        <p className="text-lg text-ink-warm leading-relaxed">
                            <strong className="text-brand-brown">Mellby Ved</strong> jobbar praktiskt och miljömedvetet, och vi vill göra det enkelt för dig att få rätt ved i rätt format. Vill du hämta själv eller få det levererat hem? <strong className="text-brand-green">Du väljer.</strong>
                        </p>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
