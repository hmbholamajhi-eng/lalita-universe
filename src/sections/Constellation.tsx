import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { constellationLines, starNotes } from '../data/messages';
import { Reveal } from '../components/Reveal';
import { useIsNarrow, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { seeded } from '../utils';
import '../styles/constellation.css';

const WIDE = { w: 1000, h: 600 };
const TALL = { w: 600, h: 900 };

export function Constellation() {
  const narrow = useIsNarrow();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const [found, setFound] = useState<Set<string>>(new Set());
  const boxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boxRef, { once: true, amount: 0.3 });

  const vb = narrow ? TALL : WIDE;

  // map 0–100 grid to the current viewBox; portrait layout rotates the map
  const pos = useMemo(() => {
    const map: Record<string, { x: number; y: number }> = {};
    for (const s of starNotes) {
      map[s.id] = narrow
        ? { x: 70 + (s.y / 100) * (TALL.w - 140), y: 80 + (s.x / 100) * (TALL.h - 160) }
        : { x: 60 + (s.x / 100) * (WIDE.w - 120), y: 50 + (s.y / 100) * (WIDE.h - 100) };
    }
    return map;
  }, [narrow]);

  const dust = useMemo(() => {
    const rnd = seeded(narrow ? 11 : 7);
    return Array.from({ length: narrow ? 110 : 170 }, () => ({
      x: rnd() * vb.w,
      y: rnd() * vb.h,
      r: rnd() * 1.4 + 0.3,
      d: rnd() * 6,
      layer: rnd() > 0.5 ? 1 : 0,
    }));
  }, [narrow, vb.w, vb.h]);

  // pointer / touch parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const farX = useTransform(sx, (v) => v * -10);
  const farY = useTransform(sy, (v) => v * -10);
  const nearX = useTransform(sx, (v) => v * 18);
  const nearY = useTransform(sy, (v) => v * 18);

  const onPointer = (e: React.PointerEvent) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const open = (id: string) => {
    setActive((cur) => (cur === id ? null : id));
    setFound((prev) => new Set(prev).add(id));
  };

  const activeStar = starNotes.find((s) => s.id === active);
  const activePos = activeStar ? pos[activeStar.id] : null;

  return (
    <section id="constellation" className="section stars" aria-labelledby="stars-title">
      <div className="wrap">
        <Reveal className="stars__head">
          <p className="kicker">05 — Star map</p>
          <h2 id="stars-title" className="stars__title">
            Every star has <em>a little story</em>
          </h2>
          <p className="stars__intro">
            Tap or click a glowing star to read what it has been keeping. You have found{' '}
            <strong>
              {found.size} of {starNotes.length}
            </strong>
            .
          </p>
        </Reveal>

        <div
          ref={boxRef}
          className="stars__map"
          style={{ aspectRatio: `${vb.w} / ${vb.h}`, width: narrow ? '100%' : `min(100%, calc(82vh * ${vb.w / vb.h}))` }}
          onPointerMove={onPointer}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <svg viewBox={`0 0 ${vb.w} ${vb.h}`} className="stars__svg" role="group" aria-label="Interactive constellation">
            <defs>
              <radialGradient id="star-glow">
                <stop offset="0%" stopColor="#f4f0e8" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#a9a2c4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a9a2c4" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* grid + coordinates */}
            <g className="stars__grid" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <line key={`v${i}`} x1={(vb.w / 8) * i} x2={(vb.w / 8) * i} y1="0" y2={vb.h} />
              ))}
              {Array.from({ length: 7 }, (_, i) => (
                <line key={`h${i}`} y1={(vb.h / 6) * i} y2={(vb.h / 6) * i} x1="0" x2={vb.w} />
              ))}
              <circle cx={vb.w / 2} cy={vb.h / 2} r={Math.min(vb.w, vb.h) * 0.42} />
            </g>

            <motion.g style={{ x: farX, y: farY }} aria-hidden="true">
              {dust
                .filter((d) => d.layer === 0)
                .map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r={d.r} className="stars__dust" style={{ animationDelay: `${d.d}s` }} />
                ))}
            </motion.g>

            <motion.g style={{ x: nearX, y: nearY }}>
              <g aria-hidden="true">
                {dust
                  .filter((d) => d.layer === 1)
                  .map((d, i) => (
                    <circle key={i} cx={d.x} cy={d.y} r={d.r * 1.2} className="stars__dust stars__dust--near" style={{ animationDelay: `${d.d}s` }} />
                  ))}
              </g>

              <g className="stars__drift">
                <g className="stars__lines" aria-hidden="true">
                  {constellationLines.map(([a, b], i) => {
                    const p1 = pos[a];
                    const p2 = pos[b];
                    if (!p1 || !p2) return null;
                    const lit = found.has(a) && found.has(b);
                    return (
                      <motion.line
                        key={`${a}-${b}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        className={lit ? 'is-lit' : ''}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{ duration: reduced ? 0 : 1.6, delay: reduced ? 0 : 0.3 + i * 0.22, ease: 'easeInOut' }}
                      />
                    );
                  })}
                </g>

                {starNotes.map((s, i) => {
                  const p = pos[s.id];
                  const r = 7 * (s.size ?? 1);
                  const isActive = active === s.id;
                  return (
                    <g
                      key={s.id}
                      className={`star ${isActive ? 'is-active' : ''} ${found.has(s.id) ? 'is-found' : ''}`}
                      transform={`translate(${p.x} ${p.y})`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      aria-label={`Star ${s.label}${found.has(s.id) ? ' (found)' : ''}. Reveal its note.`}
                      onClick={() => open(s.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          open(s.id);
                        }
                        if (e.key === 'Escape') setActive(null);
                      }}
                    >
                      <circle r={r * 5} className="star__hit" />
                      <circle r={r * 4} fill="url(#star-glow)" className="star__glow" style={{ animationDelay: `${i * 0.6}s` }} />
                      <path
                        className="star__shape"
                        d={`M0 ${-r * 1.6} L${r * 0.35} ${-r * 0.35} L${r * 1.6} 0 L${r * 0.35} ${r * 0.35} L0 ${r * 1.6} L${-r * 0.35} ${r * 0.35} L${-r * 1.6} 0 L${-r * 0.35} ${-r * 0.35}Z`}
                      />
                      <circle r={r * 0.45} className="star__core" />
                      <text className="star__label" y={r * 2.6 + 14} textAnchor="middle">
                        {s.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </motion.g>

            <text className="stars__coords" x="14" y={vb.h - 14} aria-hidden="true">
              RA 05h 35m · DEC −05° 23′ · {found.size}/{starNotes.length} CHARTED
            </text>
          </svg>

          <AnimatePresence>
            {activeStar && activePos && (
              <motion.div
                key={activeStar.id}
                className={`stars__note ${activePos.x > vb.w * 0.6 ? 'is-left' : ''} ${activePos.y > vb.h * 0.7 ? 'is-up' : ''}`}
                style={{ left: `${(activePos.x / vb.w) * 100}%`, top: `${(activePos.y / vb.h) * 100}%` }}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                role="status"
              >
                <span className="mono stars__note-label">✦ {activeStar.label}</span>
                <p>{activeStar.note}</p>
                <button type="button" className="stars__note-close mono" onClick={() => setActive(null)}>
                  close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
