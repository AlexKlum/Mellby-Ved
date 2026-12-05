import { AlertTriangle, Award, Axe, FileText, PlayCircle, Shield, Truck } from 'lucide-react';
import FadeIn from '../ui/FadeIn';
import IconFeatureCard from '../ui/IconFeatureCard';

const serviceCards = [
    {
        icon: Axe,
        title: 'Konventionell fällning',
        text: 'Man kan fälla direkt från marken. Behövs det använder vi hjälpmedel som vinschar och fällriktare för extra säkerhet vid fällning.'
    },
    {
        icon: AlertTriangle,
        title: 'Sektionsfällning',
        text: 'Är omgivningen eller trädet av sådan karaktär att det är omöjligt att fälla från marken använder vi oss av en skylift och fäller det bit för bit.'
    },
    {
        icon: Truck,
        title: 'Uppkapning och bortforsling',
        text: 'Efter fällning kapar vi upp trädet efter kundens önskemål. Om så önskas hjälper vi gärna till med borttransport av ris och stock.'
    }
];

const trustItems = [
    { icon: Award, text: 'Erfarna & utbildade' },
    { icon: Shield, text: 'Ansvarsförsäkring' },
    { icon: FileText, text: 'Länsförsäkringar' }
];

export default function TreeFellingSection() {
    return (
        <section id="tradfallning" className="py-section-y bg-surface-light-color">
            <div className="max-w-content-lg mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">Trädfällning</h2>
                    <p className="text-ink-warm max-w-2xl mx-auto text-lg leading-relaxed">
                        Vi erbjuder professionella trädfällningstjänster för både stora och små projekt
                    </p>
                </FadeIn>

                <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
                    <div className="space-y-6">
                        {serviceCards.map((card, i) => (
                            <FadeIn key={card.title} delay={0.1 + i * 0.1} direction="right">
                                <IconFeatureCard
                                    icon={card.icon}
                                    title={card.title}
                                    description={<p className="text-base">{card.text}</p>}
                                />
                            </FadeIn>
                        ))}
                    </div>

                    <div className="space-y-6">
                        <FadeIn delay={0.2} direction="left">
                            <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/10 relative group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <img src="/images/tradfallning3.jpg" alt="Trädfällning" className="w-full h-64 object-cover shadow-md" />
                                <a href="https://www.youtube.com/watch?v=bCwKV-IgZPY" target="_blank" rel="noopener noreferrer" className="absolute inset-0">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-brand-green/90 backdrop-blur-sm text-contrast-white py-4 flex items-center justify-center gap-2 shadow-md group-hover:bg-brand-green transition-colors">
                                        <PlayCircle size={20} />
                                        <span className="font-medium">Se video: Sektionsfällning från Skylift</span>
                                    </div>
                                </a>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.3} direction="left">
                            <div className="bg-surface-mid-color border border-surface-border-color p-8 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <h3 className="text-xl font-serif font-bold text-brand-brown mb-4">Prissättning</h3>
                                <p className="text-ink-warm text-base leading-relaxed mb-6">
                                    Priserna baseras helt på hur lång tid vi beräknar att behöva arbeta hos er samt vilken sorts fällningsmetod som behöver användas.
                                </p>
                                <div className="bg-tip-soft-color border border-tip-border-color p-4 rounded-xl shadow-sm flex gap-3">
                                    <span className="text-tip-icon-color">💡</span>
                                    <p className="text-base text-tip-text-color">I vissa fall kan nedtagning av träd utföras kostnadsfritt om träden är passande för vedproduktion.</p>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.4} direction="left">
                            <div className="grid grid-cols-3 gap-4">
                                {trustItems.map((item) => (
                                    <div key={item.text} className="bg-surface-card-color border border-surface-border-color p-4 rounded-xl text-center flex flex-col items-center gap-2 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                        <item.icon className="text-brand-green" size={24} />
                                        <span className="text-sm font-medium text-ink-warm leading-relaxed">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>
                    </div>
                </div>

                <FadeIn delay={0.5}>
                    <div className="bg-surface-mid-color border border-surface-border-color p-8 rounded-2xl shadow-lg text-center max-w-content-sm mx-auto transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                        <h3 className="text-xl font-serif font-bold text-brand-brown mb-2">Avverkning och gallring</h3>
                        <p className="text-ink-warm leading-relaxed">
                            Vi arbetar även med gallringar och avverkningar åt skogsägare. Då har vi maskiner i olika storlekar för att effektivisera arbetet.
                        </p>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
