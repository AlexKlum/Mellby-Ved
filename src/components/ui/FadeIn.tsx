import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

const directions: Record<NonNullable<FadeInProps['direction']>, { x: number; y: number }> = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { x: 20, y: 0 },
    right: { x: -20, y: 0 },
    none: { x: 0, y: 0 }
};

// Reusable wrapper for section reveal animations and smooth entrance transitions.
export default function FadeIn({ children, delay = 0, direction = 'up', className = '' }: FadeInProps) {
    const shouldReduceMotion = useReducedMotion();
    const initialState = shouldReduceMotion ? false : { opacity: 0, ...directions[direction] };
    const whileInViewState = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 };
    const transition = shouldReduceMotion ? { duration: 0 } : { duration: 0.75, delay, ease: [0.2, 0.5, 0.3, 1] };

    return (
        <motion.div
            initial={initialState}
            whileInView={whileInViewState}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
            className={className}
        >
            {children}
        </motion.div>
    );
}
