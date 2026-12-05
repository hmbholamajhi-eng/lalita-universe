import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { capsuleMessages } from '../data/messages';
import { Reveal } from '../components/Reveal';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import '../styles/capsule.css';

export function TimeCapsule() {
  const reduced = usePrefersReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [opened, setOpened] = useState<Set<string>>(new Set());
  const msg = capsuleMessages.find((m) => m.id === openId);

  const choose = (id: string) => {
    setOpenId(id);
    setOpened((prev) => new Set(prev).add(id));
  };

  const t = reduced ? 0 : 0.9;

  return (
    <section id="capsule" className="section capsule" aria-labelledby="capsule-title">
      <div className="wrap">
        <Reveal className="capsule__head">
          <p className="kicker">10 — Time capsule · sealed {new Date().getFullYear()}</p>
          <h2 id="capsule-title" className="capsule__title">
            Open whenever you need <em>a little smile</em>
          </h2>
        </Reveal>

        <div className="capsule__lab">
          <div className={`capsule__device ${msg ? 'is-open' : ''}`} aria-hidden="true">
            <motion.div className="capsule__half capsule__half--l" animate={{ x: msg ? '-34%' : '0%', rotate: msg ? -6 : 0 }} transition={{ duration: t, ease: [0.65, 0, 0.35, 1] }}>
              <span className="capsule__label mono">L—{String(opened.size).padStart(2, '0')}</span>
            </motion.div>
            <motion.div className="capsule__glow" animate={{ opacity: msg ? 1 : 0, scale: msg ? 1 : 0.4 }} transition={{ duration: t }} />
            <motion.div className="capsule__half capsule__half--r" animate={{ x: msg ? '34%' : '0%', rotate: msg ? 6 : 0 }} transition={{ duration: t, ease: [0.65, 0, 0.35, 1] }}>
              <span className="capsule__rivets" />
            </motion.div>
          </div>

          <div className="capsule__choices" role="group" aria-label="Choose a message">
            {capsuleMessages.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`capsule__tag ${openId === m.id ? 'is-active' : ''} ${opened.has(m.id) ? 'is-opened' : ''}`}
                style={{ ['--i' as string]: i }}
                onClick={() => choose(m.id)}
                aria-pressed={openId === m.id}
                aria-controls="capsule-note"
              >
                <span className="mono capsule__tag-no">Nº {String(i + 1).padStart(2, '0')}</span>
                <span className="capsule__tag-label">{m.label}</span>
                <span className="mono capsule__tag-state">{opened.has(m.id) ? 'opened' : 'sealed'}</span>
              </button>
            ))}
          </div>

          <div id="capsule-note" className="capsule__note-wrap" aria-live="polite">
            <AnimatePresence mode="wait">
              {msg ? (
                <motion.article
                  key={msg.id}
                  className="capsule__note paper"
                  initial={{ opacity: 0, scaleY: 0.2, y: -40 }}
                  animate={{ opacity: 1, scaleY: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.4, y: -20 }}
                  transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="capsule__roll capsule__roll--top" aria-hidden="true" />
                  <p className="mono capsule__note-label">{msg.label}</p>
                  <h3 className="capsule__note-title">{msg.title}</h3>
                  <p className="capsule__note-body">{msg.message}</p>
                  <button type="button" className="capsule__reseal mono" onClick={() => setOpenId(null)}>
                    Reseal the capsule
                  </button>
                  <span className="capsule__roll capsule__roll--bottom" aria-hidden="true" />
                </motion.article>
              ) : (
                <motion.p key="empty" className="capsule__empty hand" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Pick a tag. The capsule will do the rest.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
