export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export function pickRandom<T>(items: readonly T[], avoid?: T): T {
  if (items.length <= 1) return items[0];
  let next = items[Math.floor(Math.random() * items.length)];
  let guard = 0;
  while (next === avoid && guard++ < 10) next = items[Math.floor(Math.random() * items.length)];
  return next;
}

/** Deterministic pseudo-random generator so decorative layouts stay stable between renders. */
export function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function scrollToId(id: string, reduced = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}
