import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { featuredSong } from '../data/music';
import { useMusic } from '../music/MusicContext';
import { scrollToId } from '../utils';
import { Visualizer } from './Visualizer';

/** Floating mini-player: appears once a player is loaded and the music room is off screen. */
export function MiniPlayer({ hidden }: { hidden?: boolean }) {
  const m = useMusic();
  const [roomVisible, setRoomVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const el = document.getElementById('music');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRoomVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (m.playing) setDismissed(false);
  }, [m.playing]);

  const show = !hidden && m.activated && !roomVisible && !dismissed;

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          className="mini"
          aria-label="Mini music player"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`mini__disc ${m.playing ? 'is-spinning' : ''}`} aria-hidden="true">
            <span />
          </div>
          <div className="mini__meta">
            <span className="mini__title">
              {featuredSong.title} <span lang="ko">{featuredSong.nativeTitle}</span>
            </span>
            <span className="mono mini__artist">
              {featuredSong.artist} · {m.source}
            </span>
          </div>
          <Visualizer playing={m.playing} bars={5} className="mini__viz" />
          <button type="button" className="icon-btn" onClick={m.toggle} aria-label={m.playing ? 'Pause' : 'Play'}>
            {m.playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          {m.canControlVolume && (
            <button type="button" className="icon-btn mini__mute" onClick={m.toggleMute} aria-label={m.muted ? 'Unmute' : 'Mute'} aria-pressed={m.muted}>
              {m.muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
            </button>
          )}
          <button type="button" className="icon-btn mini__go" onClick={() => scrollToId('music')} aria-label="Go to the music room">
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="mini__close"
            onClick={() => {
              m.pause();
              setDismissed(true);
            }}
            aria-label="Stop music and close mini player"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
