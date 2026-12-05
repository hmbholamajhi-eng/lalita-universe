export type SectionId =
  | 'home'
  | 'music'
  | 'poetry'
  | 'constellation'
  | 'letter'
  | 'mood'
  | 'postcard'
  | 'roast'
  | 'surprises'
  | 'capsule'
  | 'gallery'
  | 'finale';

export interface Shayari {
  id: string;
  /** Lines of the poem. Each string is rendered on its own line. */
  lines: string[];
  /** Optional short English gloss shown under the poem. */
  gloss?: string;
}

export interface Song {
  title: string;
  /** Original-language title, e.g. 봄날 */
  nativeTitle?: string;
  artist: string;
  album?: string;
  year?: number;
  /** Official YouTube video ID (from the HYBE LABELS / BANGTANTV channel). */
  youtubeId?: string;
  /** Official Spotify track ID (open.spotify.com/track/<id>). */
  spotifyId?: string;
  /** Short original note about why this song is here. No lyrics. */
  note?: string;
}

export interface StarNote {
  id: string;
  label: string;
  note: string;
  /** Position on a 0–100 grid (x, y). */
  x: number;
  y: number;
  /** Visual size multiplier. */
  size?: number;
}

export interface Mood {
  id: 'dreaming' | 'moonlight' | 'chaos' | 'sunshine';
  name: string;
  korean: string;
  tagline: string;
  description: string;
}

export interface CapsuleMessage {
  id: string;
  label: string;
  title: string;
  message: string;
}

export interface Photo {
  /** Path inside /public, e.g. "photos/01.jpg". Leave empty for a placeholder. */
  src?: string;
  alt: string;
  caption: string;
  /** Archive-style label printed under the frame. */
  date?: string;
}

export interface RoastFile {
  id: string;
  title: string;
  finding: string;
}

export type RoastIntensity = 'mild' | 'bestie' | 'chaos';

export interface RoastLine {
  text: string;
  intensity: RoastIntensity;
}
