/* Minimal typings + loaders for the official YouTube IFrame Player API and
   the official Spotify Embed iFrame API. Scripts are only requested after the
   visitor explicitly chooses to load a player. */

export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  setVolume(v: number): void;
  getVolume(): number;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  destroy(): void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      host?: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
}

export interface SpotifyController {
  play(): void;
  pause(): void;
  resume(): void;
  togglePlay(): void;
  destroy(): void;
  addListener(event: 'ready', cb: () => void): void;
  addListener(event: 'playback_update', cb: (e: { data: { isPaused: boolean; isBuffering?: boolean; position: number; duration: number } }) => void): void;
}

interface SpotifyIFrameAPI {
  createController(
    el: HTMLElement,
    opts: { uri: string; width?: string | number; height?: string | number },
    cb: (controller: SpotifyController) => void,
  ): void;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
  }
}

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = window.setTimeout(() => reject(new Error('timeout')), ms);
    p.then(
      (v) => {
        window.clearTimeout(t);
        resolve(v);
      },
      (e) => {
        window.clearTimeout(t);
        reject(e);
      },
    );
  });
}

let ytPromise: Promise<YTNamespace> | null = null;
export function loadYouTubeApi(timeout = 12000): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytPromise) {
    ytPromise = new Promise<YTNamespace>((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        if (window.YT) resolve(window.YT);
      };
      injectScript('https://www.youtube.com/iframe_api').catch(reject);
    });
    ytPromise.catch(() => (ytPromise = null));
  }
  return withTimeout(ytPromise, timeout);
}

let spPromise: Promise<SpotifyIFrameAPI> | null = null;
export function loadSpotifyApi(timeout = 12000): Promise<SpotifyIFrameAPI> {
  if (!spPromise) {
    spPromise = new Promise<SpotifyIFrameAPI>((resolve, reject) => {
      window.onSpotifyIframeApiReady = (api) => resolve(api);
      injectScript('https://open.spotify.com/embed/iframe-api/v1').catch(reject);
    });
    spPromise.catch(() => (spPromise = null));
  }
  return withTimeout(spPromise, timeout);
}
