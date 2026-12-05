import FadeIn from '../ui/FadeIn';
import { aboutContent } from '../../content/siteContent';

export default function AboutSection() {
    return (
        <section className="bg-surface-light-color py-10 sm:py-14 md:py-16">
            <div className="max-w-content-lg mx-auto px-4 sm:px-6">
                <FadeIn className="rounded-3xl border border-surface-border-color bg-surface-card-color p-6 shadow-lg shadow-black/10 sm:p-8 md:p-10">
                    <div className="mx-auto max-w-3xl text-left">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-green">
                            {aboutContent.eyebrow}
                        </p>
                        <h2 className="mb-4 text-3xl font-serif font-bold tracking-tight text-brand-brown md:text-4xl">
                            {aboutContent.heading}
                        </h2>
                        <p className="mb-6 text-base leading-relaxed text-ink-warm sm:text-lg">
                            {aboutContent.intro}
                        </p>
                        <ul className="space-y-3 text-sm leading-relaxed text-ink-warm sm:text-base">
                            {aboutContent.points.map((point) => (
                                <li key={point} className="flex items-start gap-3">
                                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-orange" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
