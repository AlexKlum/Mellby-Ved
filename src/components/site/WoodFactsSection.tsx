import { Droplets, Flame, Leaf, LucideIcon } from 'lucide-react';
import { ReactNode, useState } from 'react';
import { woodEnergyValues } from '../../content/siteContent';
import AccordionItem from '../ui/AccordionItem';
import FadeIn from '../ui/FadeIn';
import IconFeatureCard from '../ui/IconFeatureCard';

interface FactCard {
    icon: LucideIcon;
    title: string;
    text: string;
}

const factCards: FactCard[] = [
    {
        icon: Leaf,
        title: 'Förnybart bränsle',
        text: 'Ved är ett förnybart bränsle och vedeldning är ett bra alternativ om du eldar på rätt sätt.'
    },
    {
        icon: Flame,
        title: 'Populärt val',
        text: 'Den låga energikostnaden gör att 20-25 procent av villorna i Sverige idag värms med ved.'
    }
];

interface AccordionData {
    title: string;
    body: ReactNode;
}

const accordionData: AccordionData[] = [
    {
        title: 'Tillräcklig mängd luft',
        body: (
            <>
                <p className="mb-4">Lufttillförseln får inte vara för liten, då brinner inte veden. Istället bildas tjära som kan sätta sig i skorstenen och orsaka soteld.</p>
                <div className="bg-warning-soft-color border border-warning-border-color text-warning-text-color p-4 rounded-xl shadow-sm mb-4 text-base">
                    <strong>⚠️ Undvik pyreldning!</strong> Det ger en verkningsgrad på endast 10-20% samt mycket förorenade avgaser.
                </div>
                <p className="font-bold text-brand-brown mb-2">Rökens färg berättar:</p>
                <ul className="space-y-1">
                    <li>• <strong>Svart rök med kraftig lukt:</strong> Ofullständig förbränning</li>
                    <li>• <strong>Gulaktig rök:</strong> Innehåller mycket tjära</li>
                    <li>• <strong>Vit rök (kalla dagar):</strong> God förbränning, vattenånga</li>
                    <li>• <strong>Nästan osynlig (varma dagar):</strong> Optimal förbränning</li>
                </ul>
            </>
        )
    },
    {
        title: 'Tillräckligt hög temperatur',
        body: (
            <>
                <p className="mb-2">Fuktig ved kyler eldstaden och har minskat värmevärde. Nyhuggen ved innehåller 45-60% vatten, torkad ved ca 15-20%.</p>
                <p className="font-bold text-brand-brown">För att hålla igång förbränningen krävs en temperatur på omkring 900°C.</p>
            </>
        )
    },
    {
        title: 'Så tänder du brasan',
        body: (
            <ol className="list-decimal pl-5 space-y-2">
                <li>Lägg ett par extra torra vedträn i botten med ca 20 cm mellanrum</li>
                <li>Lägg tidningspapper och/eller näver mellan vedträna</li>
                <li>Stapla tunn splintved (gärna av barrträd) luftigt i flera lager</li>
                <li>Öppna dragspjäll för fullt innan du tänder</li>
                <li>Låt brasan ta sig ordentligt innan du lägger på större vedträn</li>
            </ol>
        )
    },
    {
        title: 'Elda aldrig med',
        body: (
            <div className="bg-warning-soft-color border border-warning-border-color text-warning-text-color p-4 rounded-xl shadow-sm text-base">
                <p className="font-bold mb-2">⚠️ Elda aldrig med:</p>
                <ul className="space-y-1 pl-4">
                    <li>• Mjölkkartonger och hushållssopor</li>
                    <li>• Spånskivor, impregnerat eller målat virke</li>
                    <li>• Material som frigör giftiga ämnen</li>
                </ul>
            </div>
        )
    }
];

export default function WoodFactsSection() {
    const [openAccordion, setOpenAccordion] = useState(0);

    return (
        <section id="vedfakta" className="py-section-y bg-surface-mid-color">
            <div className="max-w-content-sm mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">Vedfakta</h2>
                    <p className="text-ink-warm text-lg leading-relaxed">Allt du behöver veta om ved som energikälla</p>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {factCards.map((card, i) => (
                        <FadeIn key={card.title} delay={0.1 + i * 0.1} className="h-full">
                            <IconFeatureCard
                                icon={card.icon}
                                title={card.title}
                                description={<p className="text-base">{card.text}</p>}
                            />
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.3}>
                    <div className="bg-surface-light-color p-8 rounded-2xl border border-surface-border-color shadow-lg mb-16 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                        <div className="flex gap-4 mb-6">
                            <div className="bg-surface-card-color p-3 rounded-xl h-fit mt-1 text-brand-green shadow-sm">
                                <Droplets size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif font-bold text-brand-brown mb-2">Vikten av torr ved</h3>
                                <p className="text-ink-warm text-base leading-relaxed">Vedens energiinnehåll är proportionellt mot trädslagets densitet. Det viktiga är att man inte eldar med fuktig ved - då förbrukas en stor del av energin till att förånga vattnet.</p>
                            </div>
                        </div>
                        <div className="bg-surface-card-color border-l-4 border-brand-orange p-4 rounded-r-xl shadow-sm">
                            <p className="text-base text-ink-warm leading-relaxed">
                                <strong className="text-brand-orange">⚡ Fuktighetshalten bör inte överstiga 20%.</strong> Eldning med fuktig ved medför högre vedförbrukning, lägre effektuttag och ökade utsläpp.
                            </p>
                        </div>
                    </div>
                </FadeIn>

                <FadeIn delay={0.4} className="mb-16">
                    <h3 className="text-center text-2xl font-serif font-bold text-brand-brown mb-2">Energiinnehåll per trädslag</h3>
                    <p className="text-center text-muted text-base mb-8">kWh/m³f (kubikmeter fast volym) vid 20% fukthalt</p>
                    <div className="grid grid-cols-3 md:grid-cols-7 gap-4">
                        {woodEnergyValues.map((item) => (
                            <div key={item.name} className="bg-surface-card-color p-4 rounded-xl shadow-sm border border-surface-border-color text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
                                <div className="font-bold text-brand-brown mb-1 text-sm">{item.name}</div>
                                <div className="text-brand-green font-bold text-sm">{item.val}</div>
                                <div className="text-xs text-muted">kWh</div>
                            </div>
                        ))}
                    </div>
                </FadeIn>

                <FadeIn delay={0.5}>
                    <div className="bg-surface-card-color rounded-2xl shadow-xl shadow-black/10 border border-surface-border-color overflow-hidden">
                        <div className="bg-brand-green text-contrast-white p-6 shadow-sm">
                            <h3 className="text-xl font-serif font-bold">Hur ska jag elda? - Tips för rätt eldning</h3>
                        </div>
                        <div className="p-6">
                            {accordionData.map((item, index) => (
                                <AccordionItem
                                    key={item.title}
                                    title={item.title}
                                    isOpen={openAccordion === index}
                                    onClick={() => setOpenAccordion(openAccordion === index ? -1 : index)}
                                >
                                    {item.body}
                                </AccordionItem>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
