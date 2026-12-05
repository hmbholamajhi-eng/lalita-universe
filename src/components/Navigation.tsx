import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Menu, Music2, Pause, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { site } from '../data/lalita';
import { useMusic } from '../music/MusicContext';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { scrollToId } from '../utils';

export interface NavItem {
  id: string;
  label: string;
  /** Section ids that light up this nav item. */
  covers: string[];
}

interface Props {
  items: NavItem[];
  active: string;
  musicEnabled: boolean;
}

export function Navigation({ items, active, musicEnabled }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const reduced = usePrefersReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const music = useMusic();

  const activeItem = items.find((i) => i.covers.includes(active))?.id;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer: lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('is-locked');
    const drawer = drawerRef.current;
    const focusables = () => Array.from(drawer?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      menuBtnRef.current?.focus();
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // wait for the drawer to release the scroll lock
    window.setTimeout(() => scrollToId(id, reduced), open ? 60 : 0);
    history.replaceState(null, '', `#${id}`);
  };

  const MusicIcon = music.playing ? Pause : Music2;

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="#home" className="nav__brand" onClick={go('home')} aria-label={`${site.name} — back to the start`}>
          <span className="nav__mono" aria-hidden="true">
            {site.name.charAt(0)}.
          </span>
          <span className="nav__name">{site.name}</span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={activeItem === item.id ? 'location' : undefined}
                  className={activeItem === item.id ? 'is-active' : ''}
                >
                  {item.label}
                  {activeItem === item.id && (
                    <motion.span layoutId="nav-dot" className="nav__dot" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          {musicEnabled && (
            <button
              type="button"
              className={`nav__music ${music.playing ? 'is-playing' : ''}`}
              onClick={music.toggle}
              aria-label={music.playing ? 'Pause music' : 'Play music'}
              aria-pressed={music.playing}
              disabled={music.status[music.source] === 'error' || music.status[music.source] === 'loading'}
            >
              <MusicIcon size={16} aria-hidden="true" />
              <span className="nav__music-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
          <button
            ref={menuBtnRef}
            type="button"
            className="nav__menu"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="nav-drawer"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="nav-drawer"
            ref={drawerRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: reduced ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <button type="button" className="drawer__close icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={20} aria-hidden="true" />
            </button>
            <p className="mono drawer__label">Contents — {site.issue}</p>
            <ol className="drawer__list">
              {items.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduced ? 0 : 0.15 + i * 0.05, duration: 0.5 }}
                >
                  <a href={`#${item.id}`} onClick={go(item.id)} aria-current={activeItem === item.id ? 'location' : undefined}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ol>
            <p className="drawer__foot hand">{site.tagline}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="to-top"
            onClick={() => scrollToId('home', reduced)}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <ArrowUp size={16} aria-hidden="true" />
            <span className="mono">Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
