import type { CapsuleMessage, Mood, RoastFile, RoastLine, StarNote } from './types';

/* ─────────────────────────── STAR CONSTELLATION ─────────────────────────── */

export const starNotes: StarNote[] = [
  { id: 'sunshine', label: 'Sol', note: 'Some people bring their own sunshine.', x: 14, y: 30, size: 1.3 },
  { id: 'smile', label: 'Lumen', note: 'Never underestimate the power of a genuine smile.', x: 31, y: 60, size: 1 },
  { id: 'curious', label: 'Vela', note: 'Stay curious. Stay different.', x: 47, y: 24, size: 1.15 },
  { id: 'story', label: 'Lyra', note: 'Your story is still being written.', x: 63, y: 52, size: 1.4 },
  { id: 'laugh', label: 'Nova', note: 'That laugh could restart a stopped clock.', x: 79, y: 22, size: 1 },
  { id: 'kind', label: 'Mira', note: 'Being kind on a busy day is a quiet kind of magic.', x: 88, y: 66, size: 1.1 },
  { id: 'brave', label: 'Ursa', note: 'Small brave things count. Every single one.', x: 52, y: 80, size: 0.9 },
];

/** Pairs of star ids that are joined by constellation lines. */
export const constellationLines: [string, string][] = [
  ['sunshine', 'smile'],
  ['smile', 'curious'],
  ['curious', 'story'],
  ['story', 'laugh'],
  ['story', 'kind'],
  ['story', 'brave'],
  ['smile', 'brave'],
];

/* ─────────────────────────────── MOOD UNIVERSE ─────────────────────────────── */

export const moods: Mood[] = [
  {
    id: 'dreaming',
    name: 'Dreaming',
    korean: '꿈',
    tagline: 'Clouds you can almost lean on.',
    description:
      'Soft focus, slow time. Plans that do not need to be practical yet. The kind of afternoon where a song plays twice and nobody minds.',
  },
  {
    id: 'moonlight',
    name: 'Moonlight',
    korean: '달빛',
    tagline: 'Quiet, silver, a little mysterious.',
    description:
      'The hour when the city goes quiet and thoughts get honest. Tea going cold, a window open, the moon pretending not to listen.',
  },
  {
    id: 'chaos',
    name: 'Chaos',
    korean: '혼돈',
    tagline: 'Seventeen tabs open. All of them important.',
    description:
      'Loud laughter, sudden plans, a playlist that jumps genres every song. Nothing is organised and somehow everything works out.',
  },
  {
    id: 'sunshine',
    name: 'Sunshine',
    korean: '햇살',
    tagline: 'Warm light through a kitchen window.',
    description:
      'Golden, easy, unbothered. Good snacks, better company, and the feeling that today might be one of the nice ones.',
  },
];

/* ────────────────────────────── KOREAN POSTCARD ────────────────────────────── */

export const postcard = {
  /** 안녕, 랄리타! — informal "Hello, Lalita!" */
  greetingKo: '안녕, 랄리타!',
  greetingEn: 'Hello, Lalita!',
  /** 오늘도 행복한 하루가 되길. — "May today be a happy day too." */
  wishKo: '오늘도 행복한 하루가 되길.',
  wishEn: 'May today be a happy day too.',
  /** Romanisation helps non-Korean readers say it out loud. */
  greetingRoman: 'Annyeong, Lallita!',
  wishRoman: 'Oneuldo haengbokhan haruga doegil.',
  from: 'Between dreams & reality',
  postmark: 'SEOUL · 꿈 · DREAMS',
  backNote:
    'Wish you were here. Actually — you are, in a way. This whole little universe is postmarked with your name.',
};

/* ─────────────────────────────── TIME CAPSULE ─────────────────────────────── */

export const capsuleMessages: CapsuleMessage[] = [
  {
    id: 'sad',
    label: 'Open when you feel sad',
    title: 'For a grey-sky day',
    message:
      'It is completely fine for today to be a slow one. You do not have to fix anything right now. Get a glass of water, put on a song you love, and let the day be small. Grey skies are weather, not a forecast for forever.',
  },
  {
    id: 'motivation',
    label: 'Open when you need motivation',
    title: 'Tiny steps still count',
    message:
      'You do not need to do the whole thing. Just the next bit. Open the file, write one line, take one step. Momentum is shy — it only shows up after you start. You have started hard things before, and you can start this one too.',
  },
  {
    id: 'smile',
    label: 'Open when you want to smile',
    title: 'Mandatory smile notice',
    message:
      'Somewhere right now a dog is seeing snow for the first time. Somewhere a grandmother just nailed a TikTok dance. Somewhere, someone made a whole website about how wonderful you are. (Hi. That was the plan all along.)',
  },
  {
    id: 'because',
    label: 'Open just because',
    title: 'No reason at all',
    message:
      'No occasion. No reason. Just a reminder, delivered by a slightly over-engineered capsule, that you are appreciated exactly as you are — chaos, drama and all.',
  },
];

/* ─────────────────────────── RANDOM SURPRISE MACHINE ─────────────────────────── */

export const positiveMessages: string[] = [
  'Today has your name written on at least one good moment. Keep an eye out.',
  'You are allowed to take up space. Loudly, if necessary.',
  'Somebody is smiling right now because of something you once said.',
  'Rest is productive too. The moon takes breaks every month.',
  'You make ordinary days feel slightly cinematic.',
];

export const compliments: string[] = [
  'Your taste in music is objectively elite. The committee has spoken.',
  'You have the rare ability to make a boring queue feel like a comedy show.',
  'Main-character energy, but the kind that remembers everyone else’s name.',
  'If kindness were a font, yours would be the one everybody wants to download.',
  'Certified expert in turning “just five minutes” into a whole adventure.',
];

export const secretNotes: string[] = [
  'Secret note #07: this universe was built one late night at a time.',
  'Secret note #12: the moon in the opening scene was redrawn eleven times.',
  'Secret note #21: there is no hidden level. Or is there?',
  'Secret note #33: the roast department is fully funded and fully biased.',
];

/* ──────────────────────────── LALITA ROAST DEPARTMENT ──────────────────────────── */

export const roastFiles: RoastFile[] = [
  { id: '001', title: 'The Drama Queen', finding: 'NASA is still searching for new galaxies, but we are searching for the logic behind your decisions.' },
  { id: '002', title: 'The Reply Department', finding: 'Reply speed: Depends on planetary alignment.' },
  { id: '003', title: 'The Mood Department', finding: 'One minute: Main character energy. Next minute: Don’t talk to me. Scientists are still investigating.' },
  { id: '004', title: 'The Overthinking Institute', finding: 'Situation: Nothing happened. Brain: Let’s prepare 47 possible scenarios.' },
  { id: '005', title: 'The Attitude Archive', finding: 'Attitude level: Premium. Reason: Classified. Explanation: Not available.' },
  { id: '006', title: 'The K-Pop Emergency', finding: 'BTS releases one song and suddenly the entire universe has a new national anthem.' },
  { id: '007', title: 'The Professional Procrastinator', finding: 'Tomorrow is definitely the day. This investigation has been running for 365 tomorrows.' },
  { id: '008', title: 'The Main Character Syndrome', finding: 'Walks into a room. Background music starts. Nobody else knows what is happening.' },
  { id: '009', title: 'The Cuteness Scam', finding: 'Claims to be innocent. Evidence suggests otherwise.' },
  { id: '010', title: 'The Final Verdict', finding: 'After reviewing all available evidence, the department has concluded: Lalita is 50% chaos, 30% drama, 20% questionable decisions and 100% impossible to replace.' },
];

/** Roast generator pool. Keep everything playful — no appearance, no sensitive topics. */
export const roastLines: RoastLine[] = [
  { intensity: 'mild', text: 'Says “I’ll be ready in 5 minutes.” The department has stopped believing in minutes.' },
  { intensity: 'mild', text: 'Has 400 saved playlists. Listens to the same 3 songs.' },
  { intensity: 'mild', text: 'Opens the fridge, stares, closes it. Repeats every 20 minutes hoping for new results.' },
  { intensity: 'mild', text: 'Puts on a song to “focus”. Spends the next 40 minutes picking the song.' },
  { intensity: 'mild', text: 'Owns a planner. The planner is still waiting for its first plan.' },
  { intensity: 'bestie', text: 'Types “haha” with a completely straight face. We have the surveillance footage.' },
  { intensity: 'bestie', text: 'Can recall a BTS member’s birthday instantly. Cannot recall where the phone is. It is in her hand.' },
  { intensity: 'bestie', text: 'Sends “we need to talk” and then goes offline. Crimes against the nervous system.' },
  { intensity: 'bestie', text: 'Asks for an opinion, gets an opinion, ignores the opinion, does what was always planned.' },
  { intensity: 'bestie', text: 'Takes 47 selfies. Posts zero. Archives all of them as “evidence”.' },
  { intensity: 'chaos', text: 'Started a “quick nap” at 4 pm and woke up in a different time zone of the soul.' },
  { intensity: 'chaos', text: 'Will argue with full confidence about a fact invented three seconds ago. And win.' },
  { intensity: 'chaos', text: 'Has two moods: “I’m fine” and “The universe owes me an apology”. No middle setting.' },
  { intensity: 'chaos', text: 'Turns a 2-minute voice note into a 3-part podcast with an intermission.' },
  { intensity: 'chaos', text: 'Department analysts tried to predict her next move. Two analysts are now on leave.' },
];

export const roastReactions: string[] = [
  'The accused has been seen rolling her eyes. Noted.',
  'Defence attorney is laughing too hard to object.',
  'Evidence is overwhelming. And slightly adorable.',
  'Witness requests anonymity. Witness is everyone.',
  'Court stenographer has left the room to giggle.',
  'The jury needs a minute. The jury is crying laughing.',
];

export const roastAnnouncements: string[] = [
  'BREAKING: Department confirms 3 unread messages are “being processed”',
  'ALERT: Dramatic sigh detected 2.4 km away',
  'UPDATE: Investigation into “just one more episode” enters year four',
  'NOTICE: Mood forecast — 80% chance of chaos, clearing by evening',
  'BULLETIN: Snack supply lowered by unidentified suspect. Suspect identified.',
  'WEATHER: Scattered main-character moments across all regions',
];

export const roastDefence = {
  objection: 'OBJECTION, YOUR HONOUR!',
  statement: 'All jokes aside, the department confirms that Lalita is genuinely one of a kind.',
  stamp: 'CASE CLOSED. STILL ICONIC.',
};
