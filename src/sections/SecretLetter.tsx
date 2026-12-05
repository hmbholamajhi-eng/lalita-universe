import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { letter, site } from '../data/lalita';
import { Envelope } from '../components/Envelope';
import { Reveal } from '../components/Reveal';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import '../styles/letter.css';

export function SecretLetter() {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const openEnvelope = () => {
    setOpen(true);
    window.setTimeout(() => setShowLetter(true), reduced ? 0 : 1700);
  };

  const close = () => {
    setShowLetter(false);
    window.setTimeout(() => setOpen(false), reduced ? 0 : 500);
  };

  const step = reduced ? 0 : 0.55;

  return (
    <section id="letter" className="section letter" aria-labelledby="letter-title">
      <div className="letter__desk" aria-hidden="true">
        <span className="letter__pencil" />
        <span className="letter__ring" />
      </div>
      <div className="wrap letter__wrap">
        <Reveal className="letter__head">
          <p className="kicker">07 — Unsent, until now</p>
          <h2 id="letter-title" className="letter__title">
            A letter that was <em>waiting</em> for you
          </h2>
        </Reveal>

        <div className="letter__stage">
          <AnimatePresence mode="wait">
            {!showLetter ? (
              <motion.div key="env" exit={{ opacity: 0, y: 40, scale: 0.94 }} transition={{ duration: 0.5 }}>
                <Envelope open={open} onOpen={openEnvelope} name={site.name} />
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                id="secret-letter"
                className="letter__paper paper"
                initial={{ opacity: 0, y: 80, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0.4 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
                aria-label="The secret letter"
              >
                <p className="letter__date mono">
                  {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · written by lamplight
                </p>
                <motion.p className="letter__salute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: step }}>
                  {letter.salutation}
                </motion.p>
                {letter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    className="letter__para"
                    initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: step * (i + 2), duration: reduced ? 0 : 0.9 }}
                  >
                    {p}
                  </motion.p>
                ))}
                <motion.p
                  className="letter__signoff"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: step * (letter.paragraphs.length + 2) }}
                >
                  {letter.signOff}
                </motion.p>
                <svg className="letter__sig" viewBox="0 0 420 110" role="img" aria-label={`Signature: ${letter.signature}`}>
                  <motion.text
                    x="10"
                    y="78"
                    initial={{ strokeDashoffset: 900, fillOpacity: 0 }}
                    animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
                    transition={{
                      strokeDashoffset: { delay: step * (letter.paragraphs.length + 3), duration: reduced ? 0 : 3.2, ease: 'easeInOut' },
                      fillOpacity: { delay: step * (letter.paragraphs.length + 3) + (reduced ? 0 : 2.6), duration: reduced ? 0 : 1 },
                    }}
                  >
                    {letter.signature}
                  </motion.text>
                </svg>
                <div className="letter__actions">
                  <button type="button" className="btn btn--ink" onClick={close}>
                    Fold it back
                  </button>
                </div>
                <span className="letter__stain" aria-hidden="true" />
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
