import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { roastAnnouncements, roastDefence, roastFiles, roastLines, roastReactions } from '../data/messages';
import type { RoastFile, RoastIntensity, RoastLine } from '../data/types';
import { site } from '../data/lalita';
import { Reveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';
import { useTypewriter } from '../hooks/useTypewriter';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useSound } from '../hooks/useSound';
import { pickRandom } from '../utils';
import '../styles/roast.css';

const STAMPS = ['Confirmed', 'Classified', 'Under review', 'Proven', 'Documented', 'Witnessed', 'Top secret', 'Undeniable', 'On record'];

const INTENSITIES: { id: RoastIntensity; label: string; note: string }[] = [
  { id: 'mild', label: 'Mild teasing', note: 'Level 1 · gentle' },
  { id: 'bestie', label: 'Best-friend roast', note: 'Level 2 · honest' },
  { id: 'chaos', label: 'Maximum friendly chaos', note: 'Level 3 · unhinged (lovingly)' },
];

type Play = (cue: 'type' | 'stamp' | 'alarm' | 'tick' | 'ding') => void;

function Typed({ text, reduced, onTick, onDone }: { text: string; reduced: boolean; onTick?: () => void; onDone?: () => void }) {
  const { visible, done } = useTypewriter(text, { speed: 24, instant: reduced });
  const doneRef = useRef(false);
  useEffect(() => {
    if (!done && visible.length % 3 === 0) onTick?.();
    if (done && !doneRef.current) {
      doneRef.current = true;
      onDone?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, done]);
  return (
    <>
      <span aria-hidden="true">
        {visible}
        {!done && <span className="roast__caret" />}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}

function CaseFile({ file, index, reduced, play }: { file: RoastFile; index: number; reduced: boolean; play: Play }) {
  const [open, setOpen] = useState(false);
  const [stamped, setStamped] = useState(false);
  const isVerdict = index === roastFiles.length - 1;
  const stamp = isVerdict ? 'Final' : STAMPS[index % STAMPS.length];
  const tilt = ((index * 53) % 7) - 3;

  return (
    <li className={`file ${open ? 'is-open' : ''} ${isVerdict ? 'file--verdict' : ''}`} style={{ ['--tilt' as string]: `${tilt}deg` }}>
      <button
        type="button"
        className="file__tab"
        aria-expanded={open}
        aria-controls={`file-${file.id}`}
        onClick={() => {
          setOpen((o) => !o);
          if (!open) play('tick');
        }}
      >
        <span className="mono">File {file.id}</span>
        <span className="file__title">{file.title}</span>
        <span className="file__toggle mono">{open ? 'close file' : 'open file'}</span>
      </button>
      <div id={`file-${file.id}`} className="file__body" hidden={!open}>
        {open && (
          <>
            <p className="file__label mono">Findings:</p>
            <p className="file__finding">
              <Typed
                text={file.finding}
                reduced={reduced}
                onTick={() => play('type')}
                onDone={() => {
                  setStamped(true);
                  play('stamp');
                }}
              />
            </p>
            <p className="file__meta mono">
              Case officer: Dept. of {site.name} Affairs · Evidence items: {(index + 3) * 7}
            </p>
            <span className={`stamp file__stamp ${stamped ? 'is-in' : ''}`} aria-hidden={!stamped}>
              {stamp}
            </span>
          </>
        )}
      </div>
    </li>
  );
}

function RoastGenerator({ reduced, play }: { reduced: boolean; play: Play }) {
  const [intensity, setIntensity] = useState<RoastIntensity>('bestie');
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'result'>('idle');
  const [current, setCurrent] = useState<RoastLine | null>(null);
  const [reaction, setReaction] = useState('');
  const [stamped, setStamped] = useState(false);
  const [count, setCount] = useState(0);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const roast = () => {
    const pool = roastLines.filter((r) => r.intensity === intensity);
    if (!pool.length) return;
    setStamped(false);
    setPhase('scanning');
    play('alarm');
    timer.current = window.setTimeout(
      () => {
        setCurrent((prev) => pickRandom(pool, prev ?? undefined));
        setReaction((prev) => pickRandom(roastReactions, prev));
        setCount((c) => c + 1);
        setPhase('result');
      },
      reduced ? 0 : 1600,
    );
  };

  return (
    <div className="gen">
      <div className="gen__head">
        <p className="mono gen__label">Interactive roast generator · authorised personnel only</p>
        <fieldset className="gen__levels">
          <legend className="sr-only">Roast intensity</legend>
          {INTENSITIES.map((lvl) => (
            <label key={lvl.id} className={`gen__level ${intensity === lvl.id ? 'is-active' : ''}`}>
              <input type="radio" name="roast-intensity" value={lvl.id} checked={intensity === lvl.id} onChange={() => setIntensity(lvl.id)} />
              <span className="gen__level-name">{lvl.label}</span>
              <span className="mono gen__level-note">{lvl.note}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={`gen__screen gen__screen--${intensity}`} aria-live="polite">
        <AnimatePresence mode="wait">
          {phase === 'idle' && (
            <motion.p key="idle" className="gen__idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Awaiting suspect. Press the button below — if you dare.
            </motion.p>
          )}
          {phase === 'scanning' && (
            <motion.div key="scan" className="gen__scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status">
              <span className="gen__scanline" aria-hidden="true" />
              <p className="mono">Analysing evidence…</p>
              <div className="gen__bar" aria-hidden="true">
                <span />
              </div>
              <p className="mono gen__scan-sub">cross-referencing 4,281 voice notes</p>
            </motion.div>
          )}
          {phase === 'result' && current && (
            <motion.div key={`r-${count}`} className="gen__result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="mono gen__case">Case Nº {String(100 + count).padStart(4, '0')} · intensity: {intensity}</p>
              <p className="gen__roast">
                <Typed
                  text={current.text}
                  reduced={reduced}
                  onTick={() => play('type')}
                  onDone={() => {
                    setStamped(true);
                    play('stamp');
                  }}
                />
              </p>
              <span className={`stamp stamp--verified ${stamped ? 'is-in' : ''}`} aria-hidden={!stamped}>
                Verified
              </span>
              {stamped && (
                <motion.p className="gen__reaction hand" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  {reaction}
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MagneticButton className="btn gen__btn" onClick={roast} disabled={phase === 'scanning'}>
        {phase === 'idle' ? 'Roast me, if you dare' : 'Another roast'}
      </MagneticButton>
    </div>
  );
}

export function RoastDepartment() {
  const reduced = usePrefersReducedMotion();
  const [sound, setSound] = useState(false);
  const [defence, setDefence] = useState(false);
  const play = useSound(sound);

  return (
    <section id="roast" className="section roast" aria-labelledby="roast-title">
      <div className="roast__ticker" aria-label="Department announcements">
        <div className={`roast__ticker-track ${reduced ? 'is-static' : ''}`}>
          {[...roastAnnouncements, ...roastAnnouncements].map((a, i) => (
            <span key={i} aria-hidden={i >= roastAnnouncements.length}>
              <b>●</b> {a}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <header className="roast__head">
          <Reveal>
            <p className="mono roast__dept">Dept. Nº 23 · Internal affairs · Clearance level: best friend</p>
            <h2 id="roast-title" className="roast__title">
              The {site.name} <span>Roast</span> Department
            </h2>
            <p className="roast__sub">“With respect, your honour… we have some complaints.”</p>
          </Reveal>
          <div className="roast__side">
            <span className="stamp stamp--static roast__classified" aria-hidden="true">
              Classified
            </span>
            <button type="button" className="roast__sound mono" onClick={() => setSound((s) => !s)} aria-pressed={sound}>
              {sound ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
              Dramatic sound effects: {sound ? 'on' : 'off'}
            </button>
            <p className="roast__warn mono">
              <span aria-hidden="true">⚠</span> Warning: contents are 100% affectionate. No feelings were harmed in the making of these files.
            </p>
          </div>
        </header>

        <div className="roast__body">
          <div className="roast__files">
            <p className="mono roast__files-label">Evidence locker — {roastFiles.length} open investigations</p>
            <ol className="files">
              {roastFiles.map((f, i) => (
                <CaseFile key={f.id} file={f} index={i} reduced={reduced} play={play} />
              ))}
            </ol>
          </div>
          <RoastGenerator reduced={reduced} play={play} />
        </div>

        <div className={`defence ${defence ? 'is-on' : ''}`}>
          {!defence ? (
            <button
              type="button"
              className="defence__call"
              onClick={() => {
                setDefence(true);
                play('alarm');
                window.setTimeout(() => play('stamp'), reduced ? 0 : 1800);
              }}
            >
              <span className="mono">The friendship defence system</span>
              <span className="defence__call-text">Call the defence</span>
            </button>
          ) : (
            <div className="defence__panel" role="status">
              <motion.p
                className="defence__objection"
                initial={{ scale: reduced ? 1 : 2.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                {roastDefence.objection}
              </motion.p>
              <motion.p
                className="defence__statement"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.8, duration: 0.8 }}
              >
                {roastDefence.statement}
              </motion.p>
              <motion.span
                className="stamp defence__stamp is-in"
                initial={{ scale: reduced ? 1 : 3, opacity: 0, rotate: -18 }}
                animate={{ scale: 1, opacity: 1, rotate: -8 }}
                transition={{ delay: reduced ? 0 : 1.8, type: 'spring', stiffness: 380, damping: 18 }}
              >
                {roastDefence.stamp}
              </motion.span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
