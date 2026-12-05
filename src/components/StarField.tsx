import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
  tw: number;
  hue: number;
}

interface StarFieldProps {
  /** Stars per 10 000 px². */
  density?: number;
  /** 0 → invisible, 1 → fully visible (used to fade stars in). */
  visibility?: number;
  /** When true, stars rush outward like a hyperspace jump. */
  warp?: boolean;
  /** Mouse parallax strength in px. */
  parallax?: number;
  /** Slow drift speed. */
  drift?: number;
  className?: string;
}

/**
 * Canvas starfield. Pauses when offscreen; static when the visitor prefers
 * reduced motion.
 */
export function StarField({ density = 1.6, visibility = 1, warp = false, parallax = 14, drift = 0.02, className }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const visRef = useRef(visibility);
  const warpRef = useRef(warp);
  visRef.current = visibility;
  warpRef.current = warp;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let raf = 0;
    let running = true;
    let visible = true;
    let warpSpeed = 0;
    let shownVis = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(900, Math.round(((w * h) / 10000) * density));
      stars = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * w,
        y: (Math.random() - 0.5) * h,
        z: Math.random() * 0.9 + 0.1,
        r: Math.random() * 1.1 + 0.25,
        tw: Math.random() * Math.PI * 2,
        hue: Math.random(),
      }));
    };

    const draw = (t: number) => {
      shownVis += (visRef.current - shownVis) * (reduced ? 1 : 0.03);
      warpSpeed += ((warpRef.current ? 1 : 0) - warpSpeed) * 0.05;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;

      for (const s of stars) {
        if (!reduced) {
          s.y += drift * s.z;
          if (warpSpeed > 0.01) {
            const f = 1 + warpSpeed * 0.06 * s.z;
            s.x *= f;
            s.y *= f;
          }
          if (s.y > h / 2) s.y = -h / 2;
          if (Math.abs(s.x) > w * 0.75 || Math.abs(s.y) > h * 0.75) {
            s.x = (Math.random() - 0.5) * w * 0.3;
            s.y = (Math.random() - 0.5) * h * 0.3;
          }
        }
        const px = cx + s.x + mouse.x * parallax * s.z;
        const py = cy + s.y + mouse.y * parallax * s.z;
        const twinkle = reduced ? 0.85 : 0.55 + 0.45 * Math.sin(t * 0.0012 * (0.5 + s.z) + s.tw);
        const alpha = Math.max(0, Math.min(1, shownVis * twinkle * (0.35 + s.z * 0.65)));
        if (alpha < 0.01) continue;
        const color = s.hue > 0.85 ? `rgba(201,154,156,${alpha})` : s.hue > 0.7 ? `rgba(169,162,196,${alpha})` : `rgba(244,240,232,${alpha})`;

        if (warpSpeed > 0.05) {
          const len = warpSpeed * 26 * s.z;
          const ang = Math.atan2(s.y, s.x);
          ctx.strokeStyle = color;
          ctx.lineWidth = s.r * s.z * 1.4;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - Math.cos(ang) * len, py - Math.sin(ang) * len);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, s.r * (0.6 + s.z * 0.6), 0, Math.PI * 2);
          ctx.fill();
          if (s.r > 1.15 && s.z > 0.75) {
            ctx.fillStyle = `rgba(244,240,232,${alpha * 0.12})`;
            ctx.beginPath();
            ctx.arc(px, py, s.r * 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const loop = (t: number) => {
      if (!running) return;
      draw(t);
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    build();
    start();

    const ro = new ResizeObserver(() => {
      build();
      if (reduced || !visible) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    window.addEventListener('pointermove', onMove, { passive: true });

    // In reduced-motion mode redraw when visibility changes.
    let staticTimer = 0;
    if (reduced) staticTimer = window.setInterval(() => draw(0), 400);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearInterval(staticTimer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [density, parallax, drift, reduced]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" style={{ width: '100%', height: '100%' }} />;
}
