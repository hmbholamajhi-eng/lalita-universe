import { motion } from 'motion/react';
import type { Shayari } from '../data/types';
import { useTypewriter } from '../hooks/useTypewriter';

interface Props {
  poem: Shayari;
  index: number;
  total: number;
  signature: string;
  reduced: boolean;
}

/** One shayari on letter paper, typed out line by line in a handwritten hand. */
export function PoetryCard({ poem, index, total, signature, reduced }: Props) {
  const full = poem.lines.join('\n');
  const { visible, done } = useTypewriter(full, { speed: 38, instant: reduced, delay: 450 });
  const shownLines = visible.split('\n');

  return (
    <motion.article
      key={poem.id}
      className="poem paper"
      initial={{ opacity: 0, rotate: -1.5, y: 24 }}
      animate={{ opacity: 1, rotate: index % 2 ? 0.8 : -0.6, y: 0 }}
      exit={{ opacity: 0, rotate: 2, y: -18 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-roledescription="shayari"
    >
      <header className="poem__head mono">
        <span>
          Nº {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span>shayari · hinglish</span>
      </header>

      {/* Screen readers get the whole poem at once; the typed version is visual only. */}
      <p className="sr-only">{poem.lines.join(' ')}</p>
      <div className="poem__body" aria-hidden="true">
        {poem.lines.map((line, i) => (
          <p key={i} className="poem__line">
            <span className="poem__typed">
              {shownLines[i] ?? ''}
              {!done && i === shownLines.length - 1 && <span className="poem__caret" />}
            </span>
            <span className="poem__ghost">{line}</span>
          </p>
        ))}
      </div>

      <footer className={`poem__foot ${done ? 'is-done' : ''}`}>
        {poem.gloss && <p className="poem__gloss">{poem.gloss}</p>}
        <p className="poem__sign">{signature}</p>
      </footer>
      <span className="poem__tape" aria-hidden="true" />
    </motion.article>
  );
}
