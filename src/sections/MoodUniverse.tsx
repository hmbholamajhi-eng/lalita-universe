import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { moods } from '../data/messages';
import type { Mood } from '../data/types';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { seeded } from '../utils';
import '../styles/mood.css';

function Illustration({ id }: { id: Mood['id'] }) {
  switch (id) {
    case 'dreaming':
      return (
        <svg viewBox="0 0 300 220" className="mood__art" aria-hidden="true">
          <g fill="#f4f0e8">
            <path d="M60 150 a40 40 0 0 1 40 -46 a52 52 0 0 1 98 -6 a38 38 0 0 1 46 52 z" opacity="0.95" />
            <path d="M20 190 a26 26 0 0 1 30 -30 a36 36 0 0 1 66 2 a24 24 0 0 1 24 28 z" opacity="0.7" />
          </g>
          <g fill="none" stroke="#6f6894" strokeWidth="2" strokeLinecap="round">
            <path d="M210 40 q 10 -14 20 0 t 20 0" />
            <path d="M228 66 q 7 -9 14 0 t 14 0" opacity="0.6" />
          </g>
          <text x="236" y="34" fontFamily="Caveat, cursive" fontSize="26" fill="#6f6894">
            z
          </text>
        </svg>
      );
    case 'moonlight':
      return (
        <svg viewBox="0 0 300 220" className="mood__art" aria-hidden="true">
          <circle cx="150" cy="104" r="70" fill="#d5d4d0" />
          <circle cx="182" cy="86" r="66" fill="#111827" />
          <g fill="#d5d4d0">
            <circle cx="52" cy="40" r="2" />
            <circle cx="250" cy="170" r="1.6" />
            <circle cx="240" cy="40" r="2.4" />
            <circle cx="40" cy="170" r="1.4" />
          </g>
          <path d="M20 205 H280" stroke="#d5d4d0" strokeWidth="1" strokeDasharray="2 6" />
        </svg>
      );
    case 'chaos':
      return (
        <svg viewBox="0 0 300 220" className="mood__art mood__art--chaos" aria-hidden="true">
          <path
            d="M150 110 m-10 0 a10 10 0 1 1 20 0 a20 20 0 1 1 -40 0 a30 30 0 1 1 60 0 a40 40 0 1 1 -80 0 a50 50 0 1 1 100 0 a60 60 0 1 1 -120 0"
            fill="none"
            stroke="#111827"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M240 30 l10 22 l24 4 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -4z" fill="#e6b765" stroke="#111827" strokeWidth="3" />
          <path d="M30 40 l30 20 M60 40 l-30 20" stroke="#b3262d" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'sunshine':
      return (
        <svg viewBox="0 0 300 220" className="mood__art mood__art--sun" aria-hidden="true">
          <g className="mood__rays" stroke="#b5651d" strokeWidth="4" strokeLinecap="round">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <line key={i} x1={150 + Math.cos(a) * 62} y1={110 + Math.sin(a) * 62} x2={150 + Math.cos(a) * 88} y2={110 + Math.sin(a) * 88} />;
            })}
          </g>
          <circle cx="150" cy="110" r="48" fill="#e6b765" />
          <path d="M132 112 q 18 18 36 0" stroke="#5a3a12" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="134" cy="98" r="4" fill="#5a3a12" />
          <circle cx="166" cy="98" r="4" fill="#5a3a12" />
        </svg>
      );
  }
}

function Particles({ id, reduced }: { id: Mood['id']; reduced: boolean }) {
  const items = useMemo(() => {
    const rnd = seeded(id.length * 97 + 3);
    const count = id === 'chaos' ? 34 : id === 'dreaming' ? 12 : 40;
    return Array.from({ length: count }, (_, i) => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: id === 'dreaming' ? 80 + rnd() * 160 : id === 'chaos' ? 8 + rnd() * 18 : 2 + rnd() * 4,
      delay: -rnd() * 12,
      dur: (id === 'chaos' ? 2 : 8) + rnd() * 8,
      hue: i % 4,
    }));
  }, [id]);
  if (reduced) return null;
  return (
    <div className={`particles particles--${id}`} aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          data-hue={p.hue}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

export function MoodUniverse() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(1);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const mood = moods[index];

  const onKey = (e: React.KeyboardEvent) => {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % moods.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + moods.length) % moods.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = moods.length - 1;
    else return;
    e.preventDefault();
    setIndex(next);
    tabsRef.current[next]?.focus();
  };

  if (!moods.length) return null;

  return (
    <section id="mood" className="mood" data-mood={mood.id} aria-labelledby="mood-title">
      <AnimatePresence initial={false}>
        <motion.div
          key={mood.id}
          className={`mood__bg mood__bg--${mood.id}`}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <Particles id={mood.id} reduced={reduced} />
        </motion.div>
      </AnimatePresence>

      <div className="mood__inner wrap">
        <header className="mood__head">
          <p className="kicker">06 — Mood universe · an installation in four rooms</p>
          <h2 id="mood-title" className="sr-only">
            Mood universe
          </h2>
          <div className="mood__tabs" role="tablist" aria-label="Choose a world" onKeyDown={onKey}>
            {moods.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                id={`mood-tab-${m.id}`}
                role="tab"
                type="button"
                aria-selected={i === index}
                aria-controls="mood-panel"
                tabIndex={i === index ? 0 : -1}
                className={`mood__tab ${i === index ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
              >
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                {m.name}
              </button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={mood.id}
            id="mood-panel"
            role="tabpanel"
            aria-labelledby={`mood-tab-${mood.id}`}
            className={`mood__panel mood__panel--${mood.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mood__text">
              <p className="mood__ko" lang="ko">
                {mood.korean}
              </p>
              <h3 className="mood__name">
                {mood.id === 'chaos'
                  ? mood.name.split('').map((ch, i) => (
                      <span key={i} style={{ ['--r' as string]: `${((i * 37) % 24) - 12}deg` }}>
                        {ch}
                      </span>
                    ))
                  : mood.name}
              </h3>
              <p className="mood__tagline">{mood.tagline}</p>
              <p className="mood__desc">{mood.description}</p>
            </div>
            <div className="mood__visual">
              <Illustration id={mood.id} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
