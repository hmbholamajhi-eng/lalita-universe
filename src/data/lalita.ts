/**
 * ════════════════════════════════════════════════════════════════════
 *  LALITA — A LITTLE UNIVERSE OF HER OWN
 *  Central content configuration
 * ════════════════════════════════════════════════════════════════════
 *
 *  Everything personal lives here (or in the files this one imports).
 *  UI components never hard-code content — edit text here and the whole
 *  site updates.
 *
 *  • Name, intro and finale lines ........ this file
 *  • Secret letter ....................... this file
 *  • Section visibility .................. this file (`sections`)
 *  • Gallery photos ...................... this file (`photos`)
 *  • Shayari ............................. ./poetry.ts
 *  • Music source ........................ ./music.ts
 *  • Stars, moods, postcard, capsule,
 *    surprises, roast department ......... ./messages.ts
 */
import type { Photo, SectionId } from './types';
import { shayari } from './poetry';
import { featuredSong, officialSources, songRecommendations } from './music';
import {
  capsuleMessages,
  compliments,
  constellationLines,
  moods,
  positiveMessages,
  postcard,
  roastAnnouncements,
  roastDefence,
  roastFiles,
  roastLines,
  roastReactions,
  secretNotes,
  starNotes,
} from './messages';

export const site = {
  name: 'Lalita',
  title: 'LALITA — A Little Universe of Her Own',
  subtitle: 'A little universe of her own',
  tagline: 'A thousand little things, one extraordinary universe.',
  issue: 'Vol. 01 — Issue Nº 1',
};

export const intro = {
  lines: ['In a world full of ordinary things...', 'Lalita is her own little universe.'],
  enterLabel: 'Enter her universe',
};

export const finale = {
  lines: [
    'The world is huge.',
    'But this little corner has your name on it.',
    'Lalita',
    'Never stop being your own kind of wonderful.',
  ],
  replayLabel: 'Replay the universe',
};

export const letter = {
  salutation: 'Dear Lalita,',
  paragraphs: [
    'Some people make ordinary moments a little more interesting just by being themselves.',
    'This little corner of the internet is simply a collection of smiles, words, music and tiny surprises.',
    'No grand explanation. No complicated reason.',
    'Just a little universe created to make you smile.',
    'Keep being wonderfully you.',
  ],
  signOff: '— Someone who thought this little project deserved to exist.',
  /** Short signature drawn in ink at the bottom of the letter. */
  signature: 'with a smile',
};

/** Signature shown under each shayari. */
export const poetrySignature = '— for L.';

/**
 * Turn sections on or off. Hidden sections disappear from the page and
 * from the navigation.
 */
export const sections: Record<SectionId, boolean> = {
  home: true,
  music: true,
  poetry: true,
  constellation: true,
  letter: true,
  mood: true,
  postcard: true,
  roast: true,
  surprises: true,
  capsule: true,
  gallery: true,
  finale: true,
};

/**
 * PHOTO EXHIBITION
 * Only add photos you have permission to use. Put files in /public/photos/
 * and reference them as "photos/your-file.jpg". Leave `src` empty to show an
 * illustrated placeholder frame. Recommended: JPG/WebP, max 1600 px wide.
 */
export const photos: Photo[] = [
  { alt: 'Placeholder frame — add a photo', caption: 'The day the sky turned lavender', date: 'ROLL 01 · FRAME 03' },
  { alt: 'Placeholder frame — add a photo', caption: 'Chai, rain and too many opinions', date: 'ROLL 01 · FRAME 07' },
  { alt: 'Placeholder frame — add a photo', caption: 'Main character walk, exhibit A', date: 'ROLL 01 · FRAME 12' },
  { alt: 'Placeholder frame — add a photo', caption: 'A very serious face (it lasted 2 seconds)', date: 'ROLL 02 · FRAME 01' },
  { alt: 'Placeholder frame — add a photo', caption: 'Somewhere between golden hour and dinner', date: 'ROLL 02 · FRAME 05' },
  { alt: 'Placeholder frame — add a photo', caption: 'Proof that the moon follows her', date: 'ROLL 02 · FRAME 09' },
];

export const content = {
  site,
  intro,
  finale,
  letter,
  poetrySignature,
  sections,
  photos,
  shayari,
  featuredSong,
  officialSources,
  songRecommendations,
  starNotes,
  constellationLines,
  moods,
  postcard,
  capsuleMessages,
  positiveMessages,
  compliments,
  secretNotes,
  roastFiles,
  roastLines,
  roastReactions,
  roastAnnouncements,
  roastDefence,
};

export type Content = typeof content;
export default content;
