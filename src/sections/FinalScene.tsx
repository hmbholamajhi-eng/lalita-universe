import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { finale, site } from '../data/lalita';
import { StarField } from '../components/StarField';
import { Moon } from '../components/Moon';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import '../styles/finale.css';

export function FinalScene({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const moonX = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-30%', '30%']);
  const moonY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['20%', '-40%']);

  const step = reduced ? 0 : 1.8;

  return (
    <section id="finale" ref={ref} className="finale" aria-labelledby="finale-name">
      <div className="finale__sky" aria-hidden="true">
        <StarField density={1.4} drift={0.01} parallax={8} />
      </div>
      <motion.div className="finale__moon" style={{ x: moonX, y: moonY }} aria-hidden="true">
        <Moon size="100%" phase={0.5} />
      </motion.div>

      <div className="finale__copy">
        {finale.lines.map((line, i) => {
          const isName = i === 2;
          return (
            <motion.p
              key={i}
              id={isName ? 'finale-name' : undefined}
              className={`finale__line ${isName ? 'finale__name' : ''} ${i === 3 ? 'finale__last' : ''}`}
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ delay: i * step, duration: reduced ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.p>
          );
        })}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: finale.lines.length * step, duration: 1 }}>
          <MagneticButton className="btn finale__replay" onClick={onReplay}>
            ↺ {finale.replayLabel}
          </MagneticButton>
        </motion.div>
      </div>

      <footer className="finale__foot mono">
        <span>{site.title}</span>
        <span>Made with care · no tracking on this site</span>
      </footer>
    </section>
  );
}
