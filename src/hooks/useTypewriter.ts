import { useEffect, useState } from 'react';

/**
 * Reveals `text` one character at a time. Returns the visible slice and
 * whether it has finished. Instant when `instant` is true (reduced motion).
 */
export function useTypewriter(text: string, { speed = 32, start = true, instant = false, delay = 0 } = {}) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      setCount(text.length);
      return;
    }
    setCount(0);
    if (!start) return;
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) {
        const ch = text[i - 1];
        const pause = ch === ',' ? speed * 6 : ch === '.' || ch === '\n' ? speed * 10 : speed;
        timer = window.setTimeout(tick, pause);
      }
    };
    timer = window.setTimeout(tick, delay);
    return () => window.clearTimeout(timer);
  }, [text, speed, start, instant, delay]);

  return { visible: text.slice(0, count), done: count >= text.length };
}
