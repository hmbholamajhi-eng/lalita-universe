import { motion } from 'motion/react';
import { site } from '../data/lalita';
import { featuredSong } from '../data/music';
import { MoonPhases } from '../components/Moon';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { scrollToId } from '../utils';
import '../styles/home.css';

interface Props {
  contents: { id: string; title: string; note: string }[];
}

/** Editorial magazine cover. */
export function Home({ contents }: Props) {
  const reduced = usePrefersReducedMotion();
  const today = new Date();
  const stamp = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

  return (
    <section id="home" className="home paper" aria-labelledby="home-title">
      <div className="home__bar mono">
        <span>{site.issue}</span>
        <span className="home__bar-mid">Edition: The Universe</span>
        <span>
          <time dateTime={today.toISOString().slice(0, 10)}>{stamp}</time>
        </span>
      </div>

      <div className="home__grid">
        <div className="home__mast">
          <motion.p
            className="home__eyebrow mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            A digital exhibition · a secret diary · a music room
          </motion.p>
          <h1 id="home-title" className="home__title">
            <motion.span
              className="home__title-word"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: reduced ? 0 : 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
            >
              {site.name}
            </motion.span>
          </h1>
          <div className="home__sub">
            <p className="home__subtitle">
              <em>a little universe</em> of her own
            </p>
            <p className="home__vertical" lang="ko" aria-label="Korean: her own little universe">
              그녀만의 작은 우주
            </p>
          </div>
          <p className="home__tagline">“{site.tagline}”</p>

          <div className="home__annotation" aria-hidden="true">
            <svg viewBox="0 0 160 90" className="home__arrow">
              <path d="M150 10 C 120 6, 70 10, 52 40 S 30 78, 12 74" />
              <path d="M22 66 L12 74 L24 80" />
            </svg>
            <span className="hand">yes — all of this is for you</span>
          </div>
        </div>

        <aside className="home__index" aria-label="In this issue">
          <p className="mono home__index-label">In this issue</p>
          <ol>
            {contents.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(c.id, reduced);
                  }}
                >
                  <span className="mono home__index-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="home__index-title">{c.title}</span>
                  <span className="home__index-note">{c.note}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <div className="home__foot">
        <MoonPhases count={9} size={28} />
        <p className="mono home__now">
          Now playing in the room: {featuredSong.artist} — {featuredSong.title} <span lang="ko">({featuredSong.nativeTitle})</span>
        </p>
        <button type="button" className="home__scroll mono" onClick={() => scrollToId(contents[0]?.id ?? 'music', reduced)}>
          <span className="home__scroll-line" aria-hidden="true" />
          Begin reading
        </button>
      </div>

      <div className="home__film" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </section>
  );
}
