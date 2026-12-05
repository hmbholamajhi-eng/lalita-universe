/**
 * Decorative equaliser. Audio from official embeds is cross-origin, so it
 * cannot be analysed — the bars follow the real play/pause state instead.
 */
export function Visualizer({ playing, bars = 18, className }: { playing: boolean; bars?: number; className?: string }) {
  return (
    <div className={`viz ${playing ? 'is-playing' : ''} ${className ?? ''}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          style={{
            animationDelay: `${(i * 137) % 900}ms`,
            animationDuration: `${700 + ((i * 251) % 600)}ms`,
          }}
        />
      ))}
    </div>
  );
}
