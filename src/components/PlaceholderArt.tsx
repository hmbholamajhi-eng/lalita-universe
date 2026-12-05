/** Illustrated stand-ins for photos that have not been added yet. */
export function PlaceholderArt({ variant, label }: { variant: number; label?: string }) {
  const v = variant % 6;
  const palettes = [
    ['#A9A2C4', '#F4F0E8', '#202026'],
    ['#C99A9C', '#F4F0E8', '#111827'],
    ['#111827', '#D5D4D0', '#C99A9C'],
    ['#D5D4D0', '#111827', '#A9A2C4'],
    ['#E6B765', '#F4F0E8', '#202026'],
    ['#202026', '#A9A2C4', '#F4F0E8'],
  ][v];
  const [bg, fg, ac] = palettes;
  return (
    <svg viewBox="0 0 400 400" className="ph-art" role="img" aria-label={label ?? 'Illustrated placeholder'} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="400" fill={bg} />
      {v === 0 && (
        <g>
          <circle cx="270" cy="130" r="60" fill={fg} />
          <path d="M0 300 Q100 230 200 280 T400 260 V400 H0Z" fill={ac} />
          <path d="M0 340 Q120 300 240 330 T400 320 V400 H0Z" fill={ac} opacity="0.6" />
        </g>
      )}
      {v === 1 && (
        <g>
          {/* steaming cup */}
          <rect x="130" y="190" width="140" height="120" rx="14" fill={ac} />
          <path d="M270 215 a30 30 0 0 1 0 60" fill="none" stroke={ac} strokeWidth="14" />
          <g fill="none" stroke={fg} strokeWidth="6" strokeLinecap="round">
            <path d="M170 170 q-14 -20 0 -40 t0 -40" />
            <path d="M210 170 q-14 -20 0 -40 t0 -40" />
            <path d="M250 170 q-14 -20 0 -40 t0 -40" />
          </g>
          {Array.from({ length: 30 }, (_, i) => (
            <line key={i} x1={(i * 53) % 400} y1={(i * 31) % 160} x2={((i * 53) % 400) - 6} y2={((i * 31) % 160) + 18} stroke={fg} strokeWidth="2" opacity="0.6" />
          ))}
        </g>
      )}
      {v === 2 && (
        <g>
          {/* city at night */}
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={i * 46} y={180 + ((i * 37) % 90)} width="40" height="300" fill={ac} opacity={0.5 + (i % 3) * 0.2} />
          ))}
          {Array.from({ length: 40 }, (_, i) => (
            <rect key={`w${i}`} x={8 + ((i * 47) % 400)} y={220 + ((i * 29) % 160)} width="5" height="7" fill={fg} opacity="0.8" />
          ))}
          <circle cx="80" cy="80" r="26" fill={fg} />
        </g>
      )}
      {v === 3 && (
        <g>
          {/* flowers */}
          {[90, 200, 310].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={400} x2={x + (i - 1) * 10} y2={200 + i * 20} stroke={fg} strokeWidth="5" />
              {Array.from({ length: 6 }, (_, j) => {
                const a = (j / 6) * Math.PI * 2;
                return <circle key={j} cx={x + (i - 1) * 10 + Math.cos(a) * 22} cy={200 + i * 20 + Math.sin(a) * 22} r="18" fill={ac} />;
              })}
              <circle cx={x + (i - 1) * 10} cy={200 + i * 20} r="13" fill={fg} />
            </g>
          ))}
        </g>
      )}
      {v === 4 && (
        <g>
          {/* sun & long shadow walk */}
          <circle cx="200" cy="170" r="90" fill={fg} />
          <rect x="0" y="260" width="400" height="140" fill={ac} />
          <path d="M190 260 L210 260 L330 400 L250 400Z" fill={bg} opacity="0.5" />
          <rect x="192" y="200" width="16" height="60" rx="8" fill={ac} />
          <circle cx="200" cy="190" r="12" fill={ac} />
        </g>
      )}
      {v === 5 && (
        <g>
          {/* moon following */}
          <circle cx="300" cy="100" r="40" fill={ac} />
          <circle cx="316" cy="90" r="36" fill={bg} />
          <path d="M0 330 H400" stroke={fg} strokeWidth="2" strokeDasharray="4 10" />
          <circle cx="120" cy="300" r="14" fill={fg} />
          <rect x="112" y="312" width="16" height="18" fill={fg} />
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={(i * 67) % 400} cy={(i * 43) % 240} r="1.8" fill={fg} />
          ))}
        </g>
      )}
      <text x="20" y="380" fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="3" fill={fg} opacity="0.85">
        + ADD PHOTO
      </text>
    </svg>
  );
}
