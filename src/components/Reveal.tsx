import { motion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeUp, inViewOnce } from '../animations/variants';

interface Props {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: 'div' | 'section' | 'header' | 'p' | 'h2' | 'li';
}

/** Scroll-triggered reveal (once). Motion respects reduced-motion via MotionConfig. */
export function Reveal({ children, className, variants = fadeUp, delay = 0, as = 'div' }: Props) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={variants} initial="hidden" whileInView="show" viewport={inViewOnce} transition={{ delay }}>
      {children}
    </Tag>
  );
}
