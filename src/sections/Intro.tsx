import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { intro, site } from '../data/lalita';
import { StarField } from '../components/StarField';
import { Moon } from '../components/Moon';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import '../styles/intro.css';

interface Props {
  onEnter: () => void;
}

/**
 * Stage timeline (ms):
 *   0     stars fade in
 *   1200  moon rises
 *   2600  line 1
 *   5200  line 2
 *   7600  L A L I T A
 *   9200  subtitle
 *   10000 enter button
 */
const TIMELINE = [0, 1200, 2600, 5200, 7600, 9200, 10000];

export function Intro({ onEnter }: Props) {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(reduced ? TIMELINE.length : 0);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setStage(TIMELINE.length);
      return;
    }
    const timers = TIMELINE.map((t, i) => window.setTimeout(() => setStage((s) => Math.max(s, i + 1)), t + 150));
    return () => timers.forEach(window.clearTimeout);
  }, [reduced]);

  useEffect(() => {
    if (stage >= 7) window.setTimeout(() => rootRef.current?.querySelector<HTMLButtonElement>('[data-enter]')?.focus({ preventScroll: true }), 950);
  }, [stage]);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onEnter, reduced ? 0 : 1500);
  };

  const skip = () => {
    if (stage < 7) setStage(TIMELINE.length);
    else enter();
  };

  const letters = site.name.toUpperCase().split('');

  return (
    <motion.div
      ref={rootRef}
      className={`intro ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${site.title} — opening scene`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.9 } }}
    >
      <div className="intro__sky">
        <StarField visibility={stage >= 1 ? 1 : 0} warp={leaving} density={2.2} drift={0.015} />
      </div>
      <div className="intro__leak" aria-hidden="true" />

      <motion.div
        className="intro__moon"
        initial={{ opacity: 0, y: 80, scale: 0.92 }}
        animate={stage >= 2 ? { opacity: leaving ? 0 : 1, y: 0, scale: leaving ? 1.6 : 1 } : {}}
        transition={{ duration: leaving ? 1.3 : 4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Moon size="100%" phase={0.42} />
      </motion.div>

      <div className="intro__copy" aria-live="polite">
        <AnimatePresence mode="wait">
          {stage >= 3 && stage < 5 && (
            <motion.p
              key={stage === 3 ? 'l1' : 'l2'}
              className="intro__line"
              initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(6px)', y: -8 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {stage === 3 ? intro.lines[0] : intro.lines[1]}
            </motion.p>
          )}
        </AnimatePresence>

        {stage >= 5 && (
          <motion.div className="intro__title-wrap" animate={leaving ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' } : {}} transition={{ duration: 1 }}>
            <p className="intro__line intro__line--small">{intro.lines[1]}</p>
            <h1 className="intro__title" aria-label={site.name}>
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: reduced ? 0 : i * 0.18, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              ))}
            </h1>
            <motion.p
              className="intro__subtitle"
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              animate={stage >= 6 ? { opacity: 1, letterSpacing: '0.5em' } : {}}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {site.subtitle}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={stage >= 7 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
              <MagneticButton
                className="btn intro__enter"
                onClick={enter}
                disabled={stage < 7 || leaving}
                data-enter
              >
                <span className="intro__enter-star" aria-hidden="true">✦</span>
                {intro.enterLabel}
              </MagneticButton>
            </motion.div>
          </motion.div>
        )}
      </div>

      {!leaving && (
        <button type="button" className="intro__skip mono" onClick={skip}>
          {stage < 7 ? 'Skip intro' : 'Enter →'}
        </button>
      )}
      <p className="intro__meta mono" aria-hidden="true">
        {site.issue} · 그녀만의 작은 우주
      </p>
    </motion.div>
  );
}
