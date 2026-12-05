import { useId } from 'react';

interface MoonProps {
  size?: number | string;
  /** 0 = new moon, 0.5 = full, 1 = new again. */
  phase?: number;
  glow?: boolean;
  className?: string;
}

/** Illustrated SVG moon with craters and an adjustable phase shadow. */
export function Moon({ size = 220, phase = 0.5, glow = true, className }: MoonProps) {
  const id = useId().replace(/:/g, '');
  // k: 1 at new moon, 0 at full. The shadow disc slides away as the moon fills.
  const k = Math.abs(phase - 0.5) * 2;
  const shadowX = (phase < 0.5 ? -1 : 1) * (1 - k) * 132;
  const showShadow = k > 0.02;

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`mg-${id}`} cx="40%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="55%" stopColor="#e9e3d6" />
          <stop offset="100%" stopColor="#bfb8ab" />
        </radialGradient>
        <radialGradient id={`gl-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="rgba(244,240,232,0.35)" />
          <stop offset="100%" stopColor="rgba(244,240,232,0)" />
        </radialGradient>
        <clipPath id={`clip-${id}`}>
          <circle cx="100" cy="100" r="62" />
        </clipPath>
        <filter id={`blur-${id}`}>
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {glow && <circle cx="100" cy="100" r="100" fill={`url(#gl-${id})`} />}
      <circle cx="100" cy="100" r="62" fill={`url(#mg-${id})`} />
      <g clipPath={`url(#clip-${id})`} fill="#a9a29a" opacity="0.35">
        <circle cx="78" cy="80" r="11" />
        <circle cx="120" cy="70" r="6" />
        <circle cx="112" cy="118" r="14" />
        <circle cx="80" cy="128" r="5" />
        <circle cx="140" cy="100" r="4" />
        <circle cx="96" cy="100" r="3" />
      </g>
      {showShadow && (
        <g clipPath={`url(#clip-${id})`}>
          <circle cx={100 + shadowX} cy="100" r="66" fill="#0a0d16" opacity="0.92" filter={`url(#blur-${id})`} />
        </g>
      )}
    </svg>
  );
}

/** A row of moon phases used as an editorial ornament. */
export function MoonPhases({ count = 7, size = 26, className }: { count?: number; size?: number; className?: string }) {
  return (
    <div className={`moon-phases ${className ?? ''}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="moon-phases__item" style={{ animationDelay: `${i * 0.35}s` }}>
          <Moon size={size} phase={0.08 + (i / (count - 1)) * 0.84} glow={false} />
        </span>
      ))}
    </div>
  );
}
