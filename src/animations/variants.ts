import type { Transition, Variants } from 'motion/react';

export const easeOut: Transition['ease'] = [0.22, 1, 0.36, 1];
export const easeFilm: Transition['ease'] = [0.65, 0, 0.35, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: easeOut } },
};

export const stagger = (gap = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const inViewOnce = { once: true, amount: 0.25 } as const;
