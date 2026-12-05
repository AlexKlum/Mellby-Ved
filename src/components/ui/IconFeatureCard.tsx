import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';
import { cardBase, cardHover, iconWrapBase } from '../../styles/cardStyles';

interface IconFeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: ReactNode;
    variant?: 'default' | 'compact';
}

// Reusable card for feature sections with a simple icon, title, and supporting text.
export default function IconFeatureCard({ icon: Icon, title, description, variant = 'default' }: IconFeatureCardProps) {
    const isCompact = variant === 'compact';
    const iconSize = isCompact ? 20 : 24;
    const titleSize = isCompact ? 'text-base' : 'text-xl';
    const padding = isCompact ? 'p-4' : 'p-6';

    return (
        <div className={`bg-surface-card-color ${padding} ${cardBase} flex gap-4 ${cardHover}`}>
            <div className={iconWrapBase}>
                <Icon size={iconSize} />
            </div>
            <div>
                <h3 className={`${titleSize} font-serif font-bold text-brand-brown mb-2`}>{title}</h3>
                <div className="text-ink-warm leading-relaxed">{description}</div>
            </div>
        </div>
    );
}
