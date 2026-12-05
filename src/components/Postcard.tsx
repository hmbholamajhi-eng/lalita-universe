import { RotateCw } from 'lucide-react';
import { postcard } from '../data/messages';
import { site } from '../data/lalita';

interface Props {
  flipped: boolean;
  onFlip: () => void;
}

function Stamp() {
  return (
    <svg viewBox="0 0 120 150" className="pc__stamp" aria-hidden="true">
      <defs>
        <mask id="perf">
          <rect width="120" height="150" fill="#fff" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i}>
              <circle cx={5 + i * 10} cy="0" r="3.4" fill="#000" />
              <circle cx={5 + i * 10} cy="150" r="3.4" fill="#000" />
            </g>
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <g key={`v${i}`}>
              <circle cx="0" cy={5 + i * 10} r="3.4" fill="#000" />
              <circle cx="120" cy={5 + i * 10} r="3.4" fill="#000" />
            </g>
          ))}
        </mask>
      </defs>
      <g mask="url(#perf)">
        <rect width="120" height="150" fill="#f4f0e8" />
        <rect x="9" y="9" width="102" height="132" fill="#a9a2c4" />
        <circle cx="78" cy="48" r="16" fill="#f4f0e8" />
        <circle cx="72" cy="44" r="14" fill="#a9a2c4" />
        <path d="M9 120 L35 92 L52 106 L74 78 L111 116 L111 141 L9 141 Z" fill="#202026" />
        <rect x="56" y="58" width="3" height="40" fill="#202026" />
        <rect x="52" y="66" width="11" height="5" fill="#202026" />
        <text x="16" y="28" fontFamily="Gowun Batang, serif" fontSize="16" fill="#111827">
          우주
        </text>
        <text x="16" y="135" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#f4f0e8" letterSpacing="1">
          ₩ 520
        </text>
      </g>
    </svg>
  );
}

function Postmark() {
  return (
    <svg viewBox="0 0 220 120" className="pc__postmark" aria-hidden="true">
      <g fill="none" stroke="#b3262d" strokeWidth="2" opacity="0.75">
        <circle cx="60" cy="60" r="44" />
        <circle cx="60" cy="60" r="34" />
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M112 ${32 + i * 14} q 18 -8 36 0 t 36 0 t 36 0`} />
        ))}
      </g>
      <defs>
        <path id="pm-arc" d="M 22 60 A 38 38 0 1 1 98 60" />
      </defs>
      <text fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#b3262d" opacity="0.8" letterSpacing="2">
        <textPath href="#pm-arc">{postcard.postmark}</textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#b3262d" opacity="0.85">
        {new Date().getFullYear()}
      </text>
    </svg>
  );
}

/** Two-sided postcard. The whole card is a toggle button. */
export function Postcard({ flipped, onFlip }: Props) {
  return (
    <div className="pc">
      <button
        type="button"
        className={`pc__card ${flipped ? 'is-flipped' : ''}`}
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={flipped ? 'Postcard back showing the message. Press to see the front.' : 'Postcard front. Press to turn it over and read the message.'}
      >
        <span className="pc__face pc__front">
          <span className="pc__front-art" aria-hidden="true">
            <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="pc-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#111827" />
                  <stop offset="0.6" stopColor="#6f6894" />
                  <stop offset="1" stopColor="#c99a9c" />
                </linearGradient>
              </defs>
              <rect width="600" height="380" fill="url(#pc-sky)" />
              <circle cx="470" cy="90" r="40" fill="#f4f0e8" opacity="0.92" />
              {Array.from({ length: 50 }, (_, i) => (
                <circle key={i} cx={(i * 97) % 600} cy={(i * 41) % 200} r={(i % 3) * 0.5 + 0.5} fill="#f4f0e8" opacity="0.6" />
              ))}
              {/* hills */}
              <path d="M0 290 Q 120 220 240 270 T 460 250 T 600 270 L600 380 L0 380Z" fill="#202026" />
              {/* tower on the hill */}
              <rect x="300" y="150" width="6" height="110" fill="#202026" />
              <rect x="292" y="182" width="22" height="14" rx="3" fill="#202026" />
              <rect x="302" y="120" width="2" height="32" fill="#202026" />
              {/* city windows */}
              <g fill="#e6b765" opacity="0.8">
                {Array.from({ length: 34 }, (_, i) => (
                  <rect key={i} x={20 + ((i * 53) % 560)} y={300 + ((i * 29) % 60)} width="3" height="4" />
                ))}
              </g>
              <path d="M0 340 C 150 320 300 360 600 330" stroke="#c99a9c" strokeWidth="2" fill="none" opacity="0.6" />
            </svg>
          </span>
          <span className="pc__front-title">
            <span className="pc__front-ko" lang="ko">
              꿈과 현실 사이
            </span>
            <span className="pc__front-en">Greetings from somewhere between dreams and reality</span>
          </span>
          <span className="pc__flip-hint mono">
            <RotateCw size={12} aria-hidden="true" /> turn over
          </span>
        </span>

        <span className="pc__face pc__back paper">
          <span className="pc__airmail" aria-hidden="true" />
          <span className="pc__back-grid">
            <span className="pc__message">
              <span className="pc__ko pc__ko--big" lang="ko">
                {postcard.greetingKo}
              </span>
              <span className="pc__roman mono">{postcard.greetingRoman}</span>
              <span className="pc__en">{postcard.greetingEn}</span>
              <span className="pc__ko" lang="ko">
                {postcard.wishKo}
              </span>
              <span className="pc__roman mono">{postcard.wishRoman}</span>
              <span className="pc__en">{postcard.wishEn}</span>
              <span className="pc__note hand">{postcard.backNote}</span>
            </span>
            <span className="pc__divider" aria-hidden="true" />
            <span className="pc__address">
              <Stamp />
              <Postmark />
              <span className="pc__lines">
                <span className="hand">To: {site.name}</span>
                <span className="hand">Her own little universe</span>
                <span className="hand">{postcard.from}</span>
                <span className="mono pc__zip">우편번호 · 0 0 0 0 1</span>
              </span>
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
