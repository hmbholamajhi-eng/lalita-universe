import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { photos } from '../data/lalita';
import type { Photo } from '../data/types';
import { Modal } from '../components/Modal';
import { PlaceholderArt } from '../components/PlaceholderArt';
import { Reveal } from '../components/Reveal';
import { assetUrl } from '../utils';
import '../styles/gallery.css';

/** Image with graceful fallback to an illustrated placeholder. */
function Frame({ photo, index, large = false }: { photo: Photo; index: number; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!photo.src || failed) return <PlaceholderArt variant={index} label={photo.alt} />;
  return (
    <img
      src={assetUrl(photo.src)}
      alt={photo.alt}
      loading={large ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className="gallery__img"
    />
  );
}

export function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const total = photos.length;

  const go = useCallback((dir: number) => setOpen((i) => (i === null ? i : (i + dir + total) % total)), [total]);

  if (!total) return null;
  const current = open !== null ? photos[open] : null;

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="gallery__leak" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="gallery__head">
          <p className="kicker">11 — The darkroom · an analogue exhibition</p>
          <h2 id="gallery-title" className="gallery__title">
            Exposures <em>&amp;</em> evidence
          </h2>
          <p className="gallery__intro">
            Frames waiting for their photographs. Add pictures — only with permission — in <code>src/data/lalita.ts</code>.
          </p>
        </Reveal>

        <div className="strip" aria-label="Film strip">
          <div className="strip__track">
            {photos.map((p, i) => (
              <button key={i} type="button" className="strip__frame" onClick={() => setOpen(i)} aria-label={`Open frame ${i + 1}: ${p.caption}`}>
                <span className="strip__img">
                  <Frame photo={p} index={i} />
                </span>
                <span className="mono strip__no">{String(i + 1).padStart(2, '0')}A ▸</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="polaroids">
          {photos.map((p, i) => (
            <motion.li
              key={i}
              className="polaroid"
              style={{ ['--r' as string]: `${((i * 37) % 9) - 4}deg` }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <button type="button" onClick={() => setOpen(i)} aria-label={`View larger: ${p.caption}`}>
                {/* image develops like a print: clip reveal on the inner frame only */}
                <motion.span
                  className="polaroid__img"
                  variants={{
                    hidden: { clipPath: 'inset(0 0 100% 0)', filter: 'brightness(2.2) sepia(0.6)' },
                    show: {
                      clipPath: 'inset(0 0 0% 0)',
                      filter: 'brightness(1) sepia(0)',
                      transition: { duration: 1.4, delay: 0.25 + (i % 3) * 0.12, ease: [0.65, 0, 0.35, 1] },
                    },
                  }}
                >
                  <Frame photo={p} index={i} />
                </motion.span>
                <span className="polaroid__cap hand">{p.caption}</span>
                {p.date && <span className="polaroid__date mono">{p.date}</span>}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        label="Photo viewer"
        className="lightbox"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        {current && open !== null && (
          <figure
            className="lightbox__figure"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <motion.div
              key={open}
              className="lightbox__img"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Frame photo={current} index={open} large />
            </motion.div>
            <figcaption>
              <span className="hand">{current.caption}</span>
              <span className="mono">
                {current.date} · {open + 1} / {total}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__nav lightbox__nav--prev icon-btn" onClick={() => go(-1)} aria-label="Previous photo">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="lightbox__nav lightbox__nav--next icon-btn" onClick={() => go(1)} aria-label="Next photo">
          <ChevronRight aria-hidden="true" />
        </button>
      </Modal>
    </section>
  );
}
