import { Check, Sun, TreePine, Zap } from 'lucide-react';
import FadeIn from '../ui/FadeIn';
import IconFeatureCard from '../ui/IconFeatureCard';

const environmentItems = [
    {
        icon: Zap,
        title: 'Biobränslen & el',
        text: 'Alla våra maskiner drivs med biobränslen eller el för att minimera vår miljöpåverkan.'
    },
    {
        icon: TreePine,
        title: 'Vinterskörd',
        text: 'Vi tar ner skogen under vintern för att säkerställa högsta kvalitet på veden.'
    },
    {
        icon: Sun,
        title: 'Naturlig torkning',
        text: 'Under tidig vår sågas och klyvs veden. Denna får sedan torka under våren och sommaren.'
    },
    {
        icon: Check,
        title: 'Garanterat torr ved',
        text: 'Vår process försäkrar att veden är riktigt torr när ni skall elda den.'
    }
];

export default function EnvironmentSection() {
    return (
        <section className="py-section-y bg-surface-mid-color">
            <div className="max-w-content-md mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">Vår miljösträvan</h2>
                    <p className="text-ink-warm text-lg leading-relaxed">Vi värnar om miljön i varje steg av vår produktion</p>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {environmentItems.map((item, i) => (
                        <FadeIn key={item.title} delay={0.1 + i * 0.1}>
                            <IconFeatureCard
                                icon={item.icon}
                                title={item.title}
                                description={<p className="text-base">{item.text}</p>}
                            />
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.5}>
                    <div className="bg-surface-light-color border border-surface-border-color p-10 rounded-2xl text-center max-w-content-sm mx-auto shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                        <p className="text-xl font-serif italic text-ink-warm leading-relaxed">
                            Man säger ju att veden värmer många gånger...<br />
                            <span className="mt-2 block">
                                <strong className="text-brand-green not-italic">Nu är det din tur att känna av denna värme!</strong>
                            </span>
                        </p>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
