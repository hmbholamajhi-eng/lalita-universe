import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { compliments, positiveMessages, secretNotes, starNotes } from '../data/messages';
import { songRecommendations } from '../data/music';
import { shayari } from '../data/poetry';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../components/Reveal';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { pickRandom } from '../utils';
import '../styles/surprise.css';

type Category = 'shayari' | 'message' | 'compliment' | 'song' | 'star' | 'secret';

interface Fortune {
  category: Category;
  label: string;
  body: string;
  extra?: string;
}

const LABELS: Record<Category, string> = {
  shayari: 'A shayari',
  message: 'A positive message',
  compliment: 'A playful compliment',
  song: 'A BTS song for today',
  star: 'A message from the stars',
  secret: 'A secret note',
};

function draw(category: Category): Fortune {
  switch (category) {
    case 'shayari': {
      const s = pickRandom(shayari);
      return { category, label: LABELS[category], body: s.lines.join('\n') };
    }
    case 'message':
      return { category, label: LABELS[category], body: pickRandom(positiveMessages) };
    case 'compliment':
      return { category, label: LABELS[category], body: pickRandom(compliments) };
    case 'song': {
      const s = pickRandom(songRecommendations);
      return { category, label: LABELS[category], body: `BTS — ${s.title}`, extra: s.why };
    }
    case 'star': {
      const s = pickRandom(starNotes);
      return { category, label: LABELS[category], body: s.note, extra: `— star ${s.label}` };
    }
    case 'secret':
      return { category, label: LABELS[category], body: pickRandom(secretNotes) };
  }
}

export function SurpriseMachine() {
  const reduced = usePrefersReducedMotion();
  const categories = (Object.keys(LABELS) as Category[]).filter((c) => {
    if (c === 'shayari') return shayari.length > 0;
    if (c === 'message') return positiveMessages.length > 0;
    if (c === 'compliment') return compliments.length > 0;
    if (c === 'song') return songRecommendations.length > 0;
    if (c === 'star') return starNotes.length > 0;
    return secretNotes.length > 0;
  });
  const [spinning, setSpinning] = useState(false);
  const [reel, setReel] = useState<Category>(categories[0]);
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [ticket, setTicket] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const spin = () => {
    if (spinning || !categories.length) return;
    setSpinning(true);
    setFortune(null);
    const final = pickRandom(categories, fortune?.category);
    if (reduced) {
      setReel(final);
      setFortune(draw(final));
      setTicket((t) => t + 1);
      setSpinning(false);
      return;
    }
    // reel slows down: 14 ticks with growing gaps
    let t = 0;
    for (let i = 0; i < 14; i++) {
      t += 50 + i * i * 1.6;
      const cat = i === 13 ? final : categories[(i + Math.floor(Math.random() * categories.length)) % categories.length];
      timers.current.push(window.setTimeout(() => setReel(cat), t));
    }
    timers.current.push(
      window.setTimeout(() => {
        setFortune(draw(final));
        setTicket((n) => n + 1);
        setSpinning(false);
      }, t + 350),
    );
  };

  return (
    <section id="surprises" className="section surprise" aria-labelledby="surprise-title">
      <div className="wrap surprise__grid">
        <Reveal className="surprise__head">
          <p className="kicker">09 — The random surprise machine</p>
          <h2 id="surprise-title" className="surprise__title">
            Make my day <em>random</em>
          </h2>
          <p className="surprise__intro">
            A fortune machine stocked with shayari, compliments, song picks, star messages and the occasional secret. Insert one click.
          </p>
          <ul className="surprise__legend mono" aria-label="What the machine can print">
            {categories.map((c) => (
              <li key={c} className={reel === c && spinning ? 'is-lit' : ''}>
                {LABELS[c]}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="machine">
          <div className="machine__top" aria-hidden="true">
            <span className="machine__bulb" />
            <span className="machine__bulb" />
            <span className="machine__bulb" />
            <span className="machine__brand">運 · FORTUNE · 운</span>
            <span className="machine__bulb" />
            <span className="machine__bulb" />
            <span className="machine__bulb" />
          </div>
          <div className={`machine__window ${spinning ? 'is-spinning' : ''}`} aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={reel + String(spinning)}
                className="machine__reel"
                initial={{ y: '-100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }}
                transition={{ duration: 0.08 }}
              >
                {LABELS[reel]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="machine__panel">
            <MagneticButton className="machine__btn" onClick={spin} disabled={spinning} aria-describedby="machine-status">
              <span className="machine__btn-cap">{spinning ? 'Printing…' : 'Make my day random'}</span>
            </MagneticButton>
            <span className="machine__coin mono" aria-hidden="true">
              insert smile ↓
            </span>
          </div>
          <div className="machine__slot" aria-hidden="true" />
          <div className="machine__tray" id="machine-status" aria-live="polite">
            <AnimatePresence mode="wait">
              {fortune && (
                <motion.article
                  key={ticket}
                  className={`ticket ticket--${fortune.category}`}
                  initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', y: -30 }}
                  animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)', y: 0 }}
                  exit={{ opacity: 0, y: 20, rotate: 4 }}
                  transition={{ duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="ticket__no mono">
                    Ticket Nº {String(ticket).padStart(4, '0')} · {fortune.label}
                  </p>
                  <p className={`ticket__body ${fortune.category === 'shayari' ? 'hand' : ''}`}>{fortune.body}</p>
                  {fortune.extra && <p className="ticket__extra">{fortune.extra}</p>}
                  <p className="ticket__foot mono">valid forever · non-transferable</p>
                </motion.article>
              )}
            </AnimatePresence>
            {!fortune && !spinning && <p className="machine__empty mono">The tray is empty. For now.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
