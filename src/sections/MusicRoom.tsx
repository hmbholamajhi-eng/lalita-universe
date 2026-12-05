import { motion } from 'motion/react';
import { featuredSong } from '../data/music';
import { MusicPlayer } from '../components/MusicPlayer';
import { Reveal } from '../components/Reveal';
import { useMusic } from '../music/MusicContext';
import '../styles/music.css';

/** Original cover illustration (not official artwork): an empty platform at the first warm dusk. */
function CoverArt() {
  return (
    <svg viewBox="0 0 300 300" className="room__cover-art" role="img" aria-label="Illustrated cover: a quiet platform under spring snow">
      <defs>
        <linearGradient id="cv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2f4a" />
          <stop offset="0.55" stopColor="#a9a2c4" />
          <stop offset="1" stopColor="#e8c7c3" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#cv-sky)" />
      <circle cx="214" cy="88" r="26" fill="#f4f0e8" opacity="0.9" />
      <g fill="#202026">
        <rect x="0" y="210" width="300" height="90" />
        <rect x="40" y="120" width="5" height="92" />
        <rect x="40" y="118" width="70" height="5" />
        <rect x="104" y="118" width="5" height="40" />
        <rect x="200" y="150" width="4" height="62" />
      </g>
      <path d="M0 230 L300 222" stroke="#c99a9c" strokeWidth="1.5" />
      <path d="M0 246 L300 240" stroke="#c99a9c" strokeWidth="1" opacity="0.6" />
      <g fill="#f4f0e8">
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={(i * 73) % 300} cy={(i * 47) % 210} r={(i % 3) * 0.6 + 0.6} opacity={0.4 + (i % 4) * 0.15} />
        ))}
      </g>
      <text x="18" y="282" fill="#f4f0e8" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
        ILLUSTRATION · NOT OFFICIAL ART
      </text>
    </svg>
  );
}

export function MusicRoom() {
  const { playing } = useMusic();

  return (
    <section id="music" className="section room" aria-labelledby="music-title">
      <div className="room__korean" aria-hidden="true" lang="ko">
        {featuredSong.nativeTitle ?? ''}
      </div>
      <div className="wrap room__grid">
        <Reveal className="room__head">
          <p className="kicker">02 — The music room · BTS edition</p>
          <h2 id="music-title" className="room__title">
            The soundtrack <em>of this</em> little universe
          </h2>
        </Reveal>

        <div className="room__deck">
          <div className={`turntable ${playing ? 'is-playing' : ''}`}>
            <div className="turntable__sleeve">
              <CoverArt />
            </div>
            <motion.div className="turntable__record" aria-hidden="true">
              <div className="turntable__grooves" />
              <div className="turntable__label">
                <span lang="ko">{featuredSong.nativeTitle}</span>
                <small>side a</small>
              </div>
            </motion.div>
            <div className="turntable__arm" aria-hidden="true">
              <span />
            </div>
          </div>
          <p className="room__caption hand">now spinning, whenever you are ready</p>
        </div>

        <div className="room__info">
          <dl className="room__meta">
            <div>
              <dt className="mono">Artist</dt>
              <dd>{featuredSong.artist}</dd>
            </div>
            <div>
              <dt className="mono">Track</dt>
              <dd>
                {featuredSong.title} <span lang="ko">({featuredSong.nativeTitle})</span>
              </dd>
            </div>
            {featuredSong.album && (
              <div>
                <dt className="mono">Album</dt>
                <dd>
                  {featuredSong.album}
                  {featuredSong.year ? `, ${featuredSong.year}` : ''}
                </dd>
              </div>
            )}
          </dl>
          {featuredSong.note && <p className="room__note">{featuredSong.note}</p>}
          <MusicPlayer />
          <p className="room__legal mono">
            Streams only from official sources · no audio is stored on this site · lyrics belong to their writers
          </p>
        </div>
      </div>
    </section>
  );
}
