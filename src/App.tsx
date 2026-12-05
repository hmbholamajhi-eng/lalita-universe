import { AnimatePresence, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { sections, site } from './data/lalita';
import type { SectionId } from './data/types';
import { MusicProvider } from './music/MusicContext';
import { Navigation, type NavItem } from './components/Navigation';
import { MiniPlayer } from './components/MiniPlayer';
import { CustomCursor } from './components/CustomCursor';
import { useActiveSection } from './hooks/useActiveSection';
import { usePrefersReducedMotion } from './hooks/useMediaQuery';
import { Intro } from './sections/Intro';
import { Home } from './sections/Home';
import { MusicRoom } from './sections/MusicRoom';
import { PoetryGallery } from './sections/PoetryGallery';
import { KoreanPostcard } from './sections/KoreanPostcard';
import { Constellation } from './sections/Constellation';
import { MoodUniverse } from './sections/MoodUniverse';
import { SecretLetter } from './sections/SecretLetter';
import { RoastDepartment } from './sections/RoastDepartment';
import { SurpriseMachine } from './sections/SurpriseMachine';
import { TimeCapsule } from './sections/TimeCapsule';
import { PhotoGallery } from './sections/PhotoGallery';
import { FinalScene } from './sections/FinalScene';
import './styles/nav.css';

/** Page order. Titles/notes feed the "In this issue" index on the cover. */
const ORDER: { id: SectionId; title: string; note: string }[] = [
  { id: 'music', title: 'The Music Room', note: 'A BTS soundtrack, on your terms' },
  { id: 'poetry', title: 'Shayari Gallery', note: 'Words that found their way here' },
  { id: 'postcard', title: 'A Korean Postcard', note: '안녕 — from between dreams and reality' },
  { id: 'constellation', title: 'The Star Map', note: 'Every star has a little story' },
  { id: 'mood', title: 'Mood Universe', note: 'Four worlds, one visitor' },
  { id: 'letter', title: 'The Secret Letter', note: 'It was waiting for you' },
  { id: 'roast', title: 'The Roast Department', note: 'Classified complaints' },
  { id: 'surprises', title: 'Surprise Machine', note: 'Make my day random' },
  { id: 'capsule', title: 'Time Capsule', note: 'Open whenever' },
  { id: 'gallery', title: 'The Darkroom', note: 'An analogue exhibition' },
  { id: 'finale', title: 'Closing Scene', note: 'Your name on this corner' },
];

const NAV: NavItem[] = [
  { id: 'home', label: 'Home', covers: ['home'] },
  { id: 'music', label: 'Music', covers: ['music'] },
  { id: 'poetry', label: 'Poetry', covers: ['poetry', 'postcard'] },
  { id: 'constellation', label: 'Constellation', covers: ['constellation', 'mood'] },
  { id: 'letter', label: 'Letter', covers: ['letter'] },
  { id: 'surprises', label: 'Surprises', covers: ['roast', 'surprises', 'capsule', 'gallery', 'finale'] },
];

const INTRO_KEY = 'lalita:intro-seen';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [introOpen, setIntroOpen] = useState(() => {
    // Deep links (e.g. #letter) and returning visitors in the same tab skip straight in.
    if (window.location.hash && window.location.hash !== '#home') return false;
    try {
      return sessionStorage.getItem(INTRO_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const visible = useMemo(() => ORDER.filter((s) => sections[s.id]), []);
  const navItems = useMemo(
    () =>
      NAV.map((n) => ({ ...n, covers: n.covers.filter((c) => sections[c as SectionId]) }))
        .filter((n) => sections[n.id as SectionId] || n.covers.length > 0)
        .map((n) => (sections[n.id as SectionId] ? n : { ...n, id: n.covers[0] })),
    [],
  );
  const ids = useMemo(() => ['home', ...visible.map((s) => s.id)], [visible]);
  const active = useActiveSection(ids, !introOpen);

  useEffect(() => {
    document.title = site.title;
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', introOpen);
  }, [introOpen]);

  // Jump to a deep-linked section on first load.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && document.getElementById(id)) {
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }), 50);
    }
  }, []);

  const enter = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* private mode */
    }
    setIntroOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => document.getElementById('main')?.focus({ preventScroll: true }), 950);
  }, []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    window.setTimeout(() => setIntroOpen(true), reduced ? 0 : 900);
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CustomCursor />
        <div className="grain" aria-hidden="true" />

        <AnimatePresence>{introOpen && <Intro key="intro" onEnter={enter} />}</AnimatePresence>

        <div inert={introOpen || undefined} aria-hidden={introOpen || undefined}>
          <Navigation items={navItems} active={active} musicEnabled={sections.music} />
          <main id="main" tabIndex={-1}>
            {sections.home && <Home contents={visible} />}
            {visible.map(({ id }) => {
              switch (id) {
                case 'music':
                  return <MusicRoom key={id} />;
                case 'poetry':
                  return <PoetryGallery key={id} />;
                case 'postcard':
                  return <KoreanPostcard key={id} />;
                case 'constellation':
                  return <Constellation key={id} />;
                case 'mood':
                  return <MoodUniverse key={id} />;
                case 'letter':
                  return <SecretLetter key={id} />;
                case 'roast':
                  return <RoastDepartment key={id} />;
                case 'surprises':
                  return <SurpriseMachine key={id} />;
                case 'capsule':
                  return <TimeCapsule key={id} />;
                case 'gallery':
                  return <PhotoGallery key={id} />;
                case 'finale':
                  return <FinalScene key={id} onReplay={replay} />;
                default:
                  return null;
              }
            })}
          </main>
          {sections.music && <MiniPlayer hidden={introOpen} />}
        </div>
      </MusicProvider>
    </MotionConfig>
  );
}
