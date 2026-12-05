import { ExternalLink, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { featuredSong } from '../data/music';
import { officialLinks, useMusic, type MusicSource } from '../music/MusicContext';
import { Visualizer } from './Visualizer';

const labels: Record<MusicSource, string> = { youtube: 'YouTube', spotify: 'Spotify' };
const hosts: Record<MusicSource, string> = { youtube: 'youtube-nocookie.com', spotify: 'open.spotify.com' };

export function MusicPlayer() {
  const m = useMusic();
  const st = m.status[m.source];
  const link = officialLinks[m.source];
  const VolIcon = m.muted || m.volume === 0 ? VolumeX : m.volume < 50 ? Volume1 : Volume2;

  if (!m.availableSources.length) {
    return <p className="player__empty">No song configured yet — add one in src/data/music.ts.</p>;
  }

  return (
    <div className="player">
      <div className="player__tabs" role="tablist" aria-label="Choose an official source">
        {m.availableSources.map((s) => (
          <button
            key={s}
            role="tab"
            type="button"
            aria-selected={m.source === s}
            className={`player__tab ${m.source === s ? 'is-active' : ''}`}
            onClick={() => m.setSource(s)}
          >
            {labels[s]}
            <span className="mono">official</span>
          </button>
        ))}
      </div>

      <div className="player__stage" data-source={m.source}>
        {/* Embed hosts — both stay mounted so a playing source is never torn down. */}
        <div
          ref={m.ytHost}
          className="player__embed player__embed--yt"
          hidden={m.source !== 'youtube' || m.status.youtube === 'idle' || m.status.youtube === 'error'}
        />
        <div
          ref={m.spHost}
          className="player__embed player__embed--sp"
          hidden={m.source !== 'spotify' || m.status.spotify === 'idle' || m.status.spotify === 'error'}
        />

        {st === 'idle' && (
          <div className="player__consent">
            <p>
              The official {labels[m.source]} player loads only when you ask for it. Nothing plays by itself.
            </p>
            <button type="button" className="btn btn--solid" onClick={() => m.activate(m.source, false)}>
              Load the {labels[m.source]} player
            </button>
            <span className="mono player__host">source · {hosts[m.source]}</span>
          </div>
        )}

        {st === 'loading' && (
          <div className="player__consent" role="status">
            <span className="player__spinner" aria-hidden="true" />
            <p>Tuning in to the official player…</p>
          </div>
        )}

        {st === 'error' && (
          <div className="player__consent player__consent--error" role="status">
            <p>
              The {labels[m.source]} player could not load here (it may be blocked by your network, a browser extension, or the
              song may not allow embedding).
            </p>
            {link && (
              <a className="btn btn--solid" href={link} target="_blank" rel="noopener noreferrer">
                Listen on {labels[m.source]} (official) <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="player__controls">
        <button
          type="button"
          className="player__play"
          onClick={m.toggle}
          disabled={st === 'error' || st === 'loading'}
          aria-label={m.playing ? `Pause ${featuredSong.title}` : `Play ${featuredSong.title}`}
        >
          {m.playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} aria-hidden="true" />}
        </button>

        <Visualizer playing={m.playing} bars={22} className="player__viz" />

        <div className={`player__volume ${m.canControlVolume ? '' : 'is-disabled'}`}>
          <button
            type="button"
            className="icon-btn"
            onClick={m.toggleMute}
            disabled={!m.canControlVolume}
            aria-label={m.muted ? 'Unmute' : 'Mute'}
            aria-pressed={m.muted}
          >
            <VolIcon size={18} aria-hidden="true" />
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={m.muted ? 0 : m.volume}
            onChange={(e) => m.setVolume(Number(e.target.value))}
            disabled={!m.canControlVolume}
            aria-label="Volume"
            style={{ ['--val' as string]: `${m.muted ? 0 : m.volume}%` }}
          />
        </div>
      </div>
      {m.source === 'spotify' && (
        <p className="player__hint mono">Spotify sets its own volume — use the Spotify player or your device.</p>
      )}
      {m.source === 'youtube' && st === 'idle' && (
        <p className="player__hint mono">Press play or load the player. Volume controls appear once it is ready.</p>
      )}
      {link && (
        <a className="player__direct" href={link} target="_blank" rel="noopener noreferrer">
          Open on {labels[m.source]} <ExternalLink size={12} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
