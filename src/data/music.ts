import type { Song } from './types';

/**
 * THE MUSIC ROOM
 * ---------------------------------------------------------------
 * Replace `featuredSong` with Lalita's actual favourite BTS track.
 *
 * Only use OFFICIAL sources:
 *   • YouTube: the video ID from an upload on the official HYBE LABELS or
 *     BANGTANTV channel — the part after "watch?v=".
 *   • Spotify: the track ID from an open.spotify.com/track/<id> link on the
 *     official BTS artist page.
 *
 * No audio is downloaded or bundled. Nothing plays until the visitor presses play.
 * Never paste lyrics here.
 *
 * ⚠ VERIFY BEFORE DEPLOYING: the IDs below were added from memory because the
 *   build environment could not reach YouTube or Spotify. Open both links in the
 *   README checklist and confirm they are the official Spring Day uploads.
 */
export const featuredSong: Song = {
  title: 'Spring Day',
  nativeTitle: '봄날',
  artist: 'BTS',
  album: 'You Never Walk Alone',
  year: 2017,
  youtubeId: 'xEeFrLSkMm8',
  spotifyId: '0WNGsQ1oAuHzNTk8jivBKW',
  note:
    'A song about waiting for someone, and about the cold finally easing. A good soundtrack for a little universe that is always somewhere between winter and spring.',
};

/** Official channel / artist pages, used as fallback links. */
export const officialSources = {
  youtubeChannel: 'https://www.youtube.com/@HYBELABELS',
  spotifyArtist: 'https://open.spotify.com/artist/3Nrfpe0tUJi4K4DXYWgMUX',
};

/** Recommendations for the Random Surprise Machine (titles only — no lyrics). */
export const songRecommendations: { title: string; why: string }[] = [
  { title: 'Spring Day', why: 'for when you are waiting for something good to arrive' },
  { title: 'Magic Shop', why: 'for when you need a door that opens onto somewhere kinder' },
  { title: 'Butter', why: 'for walking into a room like you own it (you do)' },
  { title: 'Dynamite', why: 'for kitchen dance parties with zero audience' },
  { title: 'Life Goes On', why: 'for slow Sunday afternoons' },
  { title: 'Euphoria', why: 'for sunsets seen from a bus window' },
  { title: 'Mikrokosmos', why: 'for looking at city lights and feeling like a star' },
  { title: 'Permission to Dance', why: 'for when you need permission. Granted.' },
  { title: 'Boy With Luv', why: 'for being delighted by tiny everyday things' },
  { title: 'Yet To Come', why: 'for remembering the best part is still ahead' },
];
