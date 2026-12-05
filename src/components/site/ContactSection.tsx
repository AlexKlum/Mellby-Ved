import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo } from '../../content/siteContent';
import FadeIn from '../ui/FadeIn';

const contactContent = {
    heading: 'Kontakt',
    subtitle: 'Har du frågor, vill beställa ved eller behöver hjälp med trädfällning? Hör av dig så hjälper vi dig vidare.',
    mapsButtonLabel: 'Öppna i Google Maps',
    detailsHeading: 'Kontaktuppgifter',
    openingHoursText: 'Kontakta oss för aktuella öppettider.'
};

export default function ContactSection() {
    return (
        <section id="karta" className="py-section-y bg-surface-light-color">
            <div className="max-w-content-md mx-auto px-4">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown mb-6 tracking-tight">{contactContent.heading}</h2>
                    <p className="text-ink-warm text-lg leading-relaxed">{contactContent.subtitle}</p>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-8">
                    <FadeIn delay={0.1} direction="right">
                        <div className="rounded-2xl overflow-hidden shadow-xl h-full min-h-[400px] relative border border-surface-border-color transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                            <iframe
                                src={contactInfo.mapsEmbed}
                                width="100%"
                                height="100%"
                                title="Karta över Mellby Ved"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0 shadow-inner"
                            ></iframe>
                            <div className="absolute bottom-4 right-4 pointer-events-none">
                                <a href={contactInfo.mapsLink} target="_blank" rel="noopener noreferrer" className="bg-brand-green hover:bg-brand-green-dark text-contrast-white px-6 py-3 rounded-full font-medium shadow-lg flex items-center gap-2 transition-colors pointer-events-auto">
                                    <MapPin size={18} />
                                    {contactContent.mapsButtonLabel}
                                </a>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2} direction="left">
                        <div className="bg-surface-card-color p-10 rounded-2xl shadow-lg border border-surface-border-color h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <h3 className="text-3xl font-serif font-bold text-brand-brown mb-8 tracking-tight">{contactContent.detailsHeading}</h3>

                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="bg-surface-mid-color/80 p-3 rounded-full h-fit mt-1 text-brand-green shadow-sm">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-brown mb-1">Adress</h4>
                                        <p className="text-ink-warm text-base leading-relaxed">
                                            {contactInfo.addressLines[0]}
                                            <br />
                                            {contactInfo.addressLines[1]}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-surface-mid-color/80 p-3 rounded-full h-fit mt-1 text-brand-green shadow-sm">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-brown mb-1">Telefon</h4>
                                        <a href={contactInfo.phoneHref} className="text-ink-warm text-base leading-relaxed hover:text-brand-green transition-colors">
                                            {contactInfo.phoneDisplay}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-surface-mid-color/80 p-3 rounded-full h-fit mt-1 text-brand-green shadow-sm">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-brown mb-1">E-post</h4>
                                        <a href={`mailto:${contactInfo.mail}`} className="text-ink-warm text-base leading-relaxed hover:text-brand-green transition-colors">
                                            {contactInfo.mail}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-surface-mid-color/80 p-3 rounded-full h-fit mt-1 text-brand-orange shadow-sm">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-brown mb-1">Öppettider</h4>
                                        <p className="text-ink-warm text-base leading-relaxed">{contactContent.openingHoursText}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
