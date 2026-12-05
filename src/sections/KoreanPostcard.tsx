import { useState } from 'react';
import { postcard } from '../data/messages';
import { Postcard } from '../components/Postcard';
import { Reveal } from '../components/Reveal';
import '../styles/postcard.css';

export function KoreanPostcard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <section id="postcard" className="section postcard" aria-labelledby="postcard-title">
      <div className="postcard__stripes" aria-hidden="true" />
      <div className="wrap postcard__grid">
        <Reveal className="postcard__head">
          <p className="kicker">04 — 엽서 · Postcard</p>
          <h2 id="postcard-title" className="postcard__title">
            Postcard from somewhere <em>between dreams</em> and reality
          </h2>
          <p className="postcard__intro">Tap the card to turn it over. The Korean comes with its translation, so nothing gets lost in the mail.</p>
          <dl className="postcard__gloss">
            <div>
              <dt lang="ko">{postcard.greetingKo}</dt>
              <dd>{postcard.greetingEn}</dd>
            </div>
            <div>
              <dt lang="ko">{postcard.wishKo}</dt>
              <dd>{postcard.wishEn}</dd>
            </div>
          </dl>
        </Reveal>
        <Postcard flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      </div>
    </section>
  );
}
