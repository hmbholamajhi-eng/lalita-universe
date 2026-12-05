import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { featuredSong } from '../data/music';
import { loadSpotifyApi, loadYouTubeApi, type SpotifyController, type YTPlayer } from './embedApis';

export type MusicSource = 'youtube' | 'spotify';
export type EmbedStatus = 'idle' | 'loading' | 'ready' | 'error';

interface MusicState {
  source: MusicSource;
  status: Record<MusicSource, EmbedStatus>;
  playing: boolean;
  volume: number;
  muted: boolean;
  /** True once the visitor has loaded any player. */
  activated: boolean;
  /** Whether the active source supports our volume controls. */
  canControlVolume: boolean;
  availableSources: MusicSource[];
  setSource: (s: MusicSource) => void;
  activate: (s?: MusicSource, playWhenReady?: boolean) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  ytHost: React.RefObject<HTMLDivElement | null>;
  spHost: React.RefObject<HTMLDivElement | null>;
}

const MusicCtx = createContext<MusicState | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const availableSources = useMemo<MusicSource[]>(() => {
    const list: MusicSource[] = [];
    if (featuredSong.youtubeId) list.push('youtube');
    if (featuredSong.spotifyId) list.push('spotify');
    return list;
  }, []);

  const [source, setSourceState] = useState<MusicSource>(availableSources[0] ?? 'youtube');
  const [status, setStatus] = useState<Record<MusicSource, EmbedStatus>>({ youtube: 'idle', spotify: 'idle' });
  const [ytPlaying, setYtPlaying] = useState(false);
  const [spPlaying, setSpPlaying] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const [muted, setMuted] = useState(false);

  const ytHost = useRef<HTMLDivElement | null>(null);
  const spHost = useRef<HTMLDivElement | null>(null);
  const yt = useRef<YTPlayer | null>(null);
  const sp = useRef<SpotifyController | null>(null);
  const pendingPlay = useRef<MusicSource | null>(null);
  const volRef = useRef(volume);
  const mutedRef = useRef(muted);
  volRef.current = volume;
  mutedRef.current = muted;

  const patchStatus = (s: MusicSource, v: EmbedStatus) => setStatus((prev) => ({ ...prev, [s]: v }));

  const initYouTube = useCallback(async () => {
    if (!featuredSong.youtubeId || yt.current || !ytHost.current) return;
    patchStatus('youtube', 'loading');
    try {
      const YT = await loadYouTubeApi();
      const wrapper = ytHost.current;
      if (!wrapper) return;
      wrapper.innerHTML = '';
      const mount = document.createElement('div');
      wrapper.appendChild(mount);
      let readyTimer = 0;
      const player = new YT.Player(mount, {
        videoId: featuredSong.youtubeId,
        host: 'https://www.youtube-nocookie.com',
        width: '100%',
        height: '100%',
        playerVars: { autoplay: 0, rel: 0, playsinline: 1, modestbranding: 1, origin: window.location.origin },
        events: {
          onReady: (e) => {
            window.clearTimeout(readyTimer);
            yt.current = e.target;
            e.target.setVolume(volRef.current);
            if (mutedRef.current) e.target.mute();
            patchStatus('youtube', 'ready');
            if (pendingPlay.current === 'youtube') {
              pendingPlay.current = null;
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            const isPlaying = e.data === 1 || e.data === 3;
            setYtPlaying(isPlaying);
            if (e.data === 1) sp.current?.pause();
          },
          onError: () => {
            patchStatus('youtube', 'error');
            setYtPlaying(false);
          },
        },
      });
      readyTimer = window.setTimeout(() => {
        if (!yt.current) {
          patchStatus('youtube', 'error');
          try {
            player.destroy();
          } catch {
            /* ignore */
          }
        }
      }, 15000);
    } catch {
      patchStatus('youtube', 'error');
    }
  }, []);

  const initSpotify = useCallback(async () => {
    if (!featuredSong.spotifyId || sp.current || !spHost.current) return;
    patchStatus('spotify', 'loading');
    try {
      const api = await loadSpotifyApi();
      const wrapper = spHost.current;
      if (!wrapper) return;
      wrapper.innerHTML = '';
      const mount = document.createElement('div');
      wrapper.appendChild(mount);
      let readyTimer = 0;
      api.createController(mount, { uri: `spotify:track:${featuredSong.spotifyId}`, width: '100%', height: 152 }, (controller) => {
        sp.current = controller;
        controller.addListener('ready', () => {
          window.clearTimeout(readyTimer);
          patchStatus('spotify', 'ready');
          if (pendingPlay.current === 'spotify') {
            pendingPlay.current = null;
            controller.play();
          }
        });
        controller.addListener('playback_update', (e) => {
          const isPlaying = !e.data.isPaused;
          setSpPlaying(isPlaying);
          if (isPlaying) yt.current?.pauseVideo();
        });
      });
      readyTimer = window.setTimeout(() => {
        setStatus((prev) => (prev.spotify === 'loading' ? { ...prev, spotify: 'error' } : prev));
      }, 15000);
    } catch {
      patchStatus('spotify', 'error');
    }
  }, []);

  const activate = useCallback(
    (s: MusicSource = source, playWhenReady = false) => {
      if (s !== source) setSourceState(s);
      if (playWhenReady) pendingPlay.current = s;
      if (s === 'youtube') void initYouTube();
      else void initSpotify();
    },
    [source, initYouTube, initSpotify],
  );

  const pauseAll = useCallback(() => {
    yt.current?.pauseVideo();
    sp.current?.pause();
  }, []);

  const play = useCallback(() => {
    if (source === 'youtube') {
      sp.current?.pause();
      if (yt.current) yt.current.playVideo();
      else activate('youtube', true);
    } else {
      yt.current?.pauseVideo();
      if (sp.current && status.spotify === 'ready') sp.current.resume();
      else activate('spotify', true);
    }
  }, [source, status.spotify, activate]);

  const playing = source === 'youtube' ? ytPlaying : spPlaying;

  const toggle = useCallback(() => {
    if (playing) pauseAll();
    else play();
  }, [playing, pauseAll, play]);

  const setSource = useCallback(
    (s: MusicSource) => {
      if (s === source) return;
      pauseAll();
      setSourceState(s);
    },
    [source, pauseAll],
  );

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(v)));
    setVolumeState(clamped);
    yt.current?.setVolume(clamped);
    if (clamped > 0 && mutedRef.current) {
      setMuted(false);
      yt.current?.unMute();
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (next) yt.current?.mute();
      else yt.current?.unMute();
      return next;
    });
  }, []);

  useEffect(
    () => () => {
      try {
        yt.current?.destroy();
        sp.current?.destroy();
      } catch {
        /* ignore */
      }
    },
    [],
  );

  const value: MusicState = {
    source,
    status,
    playing,
    volume,
    muted,
    activated: playing || [status.youtube, status.spotify].some((v) => v === 'ready' || v === 'loading'),
    canControlVolume: source === 'youtube' && status.youtube === 'ready',
    availableSources,
    setSource,
    activate,
    play,
    pause: pauseAll,
    toggle,
    setVolume,
    toggleMute,
    ytHost,
    spHost,
  };

  return <MusicCtx.Provider value={value}>{children}</MusicCtx.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicCtx);
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>');
  return ctx;
}

export const officialLinks = {
  youtube: featuredSong.youtubeId ? `https://www.youtube.com/watch?v=${featuredSong.youtubeId}` : undefined,
  spotify: featuredSong.spotifyId ? `https://open.spotify.com/track/${featuredSong.spotifyId}` : undefined,
};
