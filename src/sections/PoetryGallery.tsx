import { AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Download, Shuffle } from 'lucide-react';
import { useCallback, useState } from 'react';
import { poetrySignature, site } from '../data/lalita';
import { shayari } from '../data/poetry';
import type { Shayari } from '../data/types';
import { PoetryCard } from '../components/PoetryCard';
import { Reveal } from '../components/Reveal';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import '../styles/poetry.css';

/** Draws the poem onto a canvas and downloads it as a PNG. */
async function savePoemAsImage(poem: Shayari, signature: string) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  await Promise.all([
    document.fonts.load('64px "Caveat"'),
    document.fonts.load('600 64px "Caveat"'),
    document.fonts.load('22px "JetBrains Mono"'),
    document.fonts.load('italic 30px "Fraunces Variable"'),
  ]).catch(() => undefined);

  // paper
  ctx.fillStyle = '#efe8db';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.2, H * 0.15, 50, W * 0.2, H * 0.15, W);
  glow.addColorStop(0, 'rgba(255,255,255,0.5)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  // speckle
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(110,90,60,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
  }
  // ruled lines + margin
  ctx.strokeStyle = 'rgba(169,162,196,0.35)';
  ctx.lineWidth = 2;
  for (let y = 300; y < H - 160; y += 92) {
    ctx.beginPath();
    ctx.moveTo(90, y);
    ctx.lineTo(W - 90, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(201,154,156,0.55)';
  ctx.beginPath();
  ctx.moveTo(150, 140);
  ctx.lineTo(150, H - 140);
  ctx.stroke();

  ctx.fillStyle = '#4a4852';
  ctx.font = '22px "JetBrains Mono", monospace';
  ctx.fillText(`${site.name.toUpperCase()} · WORDS THAT FOUND THEIR WAY HERE`, 90, 120);

  // poem — wrap long lines
  ctx.fillStyle = '#1b1b22';
  ctx.font = '600 62px "Caveat", cursive';
  const maxW = W - 260;
  let y = 285;
  for (const line of poem.lines) {
    const words = line.split(' ');
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxW && current) {
        ctx.fillText(current, 180, y);
        y += 92;
        current = word;
      } else current = test;
    }
    ctx.fillText(current, 180, y);
    y += 92;
  }

  ctx.fillStyle = '#9c6f72';
  ctx.font = '400 58px "Caveat", cursive';
  ctx.fillText(signature, W - 120 - ctx.measureText(signature).width, Math.min(y + 60, H - 190));

  ctx.fillStyle = '#4a4852';
  ctx.font = 'italic 28px "Fraunces Variable", Georgia, serif';
  ctx.fillText(site.tagline, 90, H - 90);

  const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, 'image/png'));
  if (!blob) throw new Error('Could not create image');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `shayari-${poem.id}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function PoetryGallery() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const total = shayari.length;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + total) % total), [total]);
  const random = () => {
    if (total < 2) return;
    let next = index;
    while (next === index) next = Math.floor(Math.random() * total);
    setIndex(next);
  };

  const save = async () => {
    setSaving('saving');
    try {
      await savePoemAsImage(shayari[index], poetrySignature);
      setSaving('saved');
    } catch {
      setSaving('error');
    }
    window.setTimeout(() => setSaving('idle'), 2400);
  };

  if (!total) return null;
  const poem = shayari[index];

  return (
    <section
      id="poetry"
      className="section poetry"
      aria-labelledby="poetry-title"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('.poetry__stage')) {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }
      }}
    >
      <div className="wrap poetry__grid">
        <Reveal className="poetry__head">
          <p className="kicker">03 — Shayari gallery</p>
          <h2 id="poetry-title" className="poetry__title">
            Words that <span className="hand">found</span> their way here
          </h2>
          <p className="poetry__intro">
            Original Hinglish verses, written for this little universe. Read one, or let chance pick for you.
          </p>
          <ol className="poetry__index" aria-label="All shayari">
            {shayari.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-current={i === index} onClick={() => setIndex(i)} className={i === index ? 'is-active' : ''}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span> {s.lines[0].replace(/,$/, '')}
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="poetry__stage" tabIndex={0} aria-label="Shayari viewer. Use the left and right arrow keys to browse." aria-live="polite">
          <AnimatePresence mode="wait">
            <PoetryCard key={poem.id} poem={poem} index={index} total={total} signature={poetrySignature} reduced={reduced} />
          </AnimatePresence>

          <div className="poetry__controls">
            <button type="button" className="icon-btn icon-btn--ink" onClick={() => go(-1)} aria-label="Previous shayari">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn--ink" onClick={random}>
              <Shuffle size={14} aria-hidden="true" /> Random shayari
            </button>
            <button type="button" className="icon-btn icon-btn--ink" onClick={() => go(1)} aria-label="Next shayari">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button type="button" className="poetry__save mono" onClick={save} disabled={saving === 'saving'}>
              <Download size={14} aria-hidden="true" />
              {saving === 'saving' ? 'Preparing…' : saving === 'saved' ? 'Saved ✓' : saving === 'error' ? 'Could not save' : 'Save as image'}
            </button>
          </div>
          <p className="sr-only" role="status">
            {saving === 'saved' ? 'Image downloaded.' : saving === 'error' ? 'The image could not be saved.' : ''}
          </p>
        </div>
      </div>
    </section>
  );
}
