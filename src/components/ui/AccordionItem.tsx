import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface AccordionItemProps {
    title: string;
    children: ReactNode;
    isOpen: boolean;
    onClick: () => void;
}

export default function AccordionItem({ title, children, isOpen, onClick }: AccordionItemProps) {
    return (
        <div className="border-b border-surface-border-color last:border-0">
            <button
                className="w-full py-4 flex justify-between items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card-color rounded"
                onClick={onClick}
            >
                <span className="font-serif font-bold text-brand-brown text-xl">{title}</span>
                <ChevronRight className={`text-brand-green transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
            >
                <div className="pb-6 text-ink-warm text-base leading-relaxed">{children}</div>
            </motion.div>
        </div>
    );
}
