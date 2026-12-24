"use client";

import { useEffect, useRef } from "react";

const COUNT = 6400; // one dot per ticker
const LEVELS = 10;

// Dim indigo through violet to white.
const palette = Array.from({ length: LEVELS }, (_, i) => {
  const k = i / (LEVELS - 1);
  const r = Math.round(62 + 193 * Math.pow(k, 1.3));
  const g = Math.round(52 + 190 * Math.pow(k, 1.9));
  const b = Math.round(200 + 55 * k);
  return `rgba(${r},${g},${b},${(0.16 + 0.84 * k).toFixed(2)})`;
});

export default function TickerSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pts = new Float32Array(COUNT * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (2 * (i + 0.5)) / COUNT;
      const r = Math.sqrt(1 - y * y);
      pts[i * 3] = Math.cos(i * golden) * r;
      pts[i * 3 + 1] = y;
      pts[i * 3 + 2] = Math.sin(i * golden) * r;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // News arriving: each ripple starts at one ticker and spreads to its neighbours.
    const ripples = Array.from({ length: 5 }, (_, i) => ({ at: Math.floor(COUNT * (0.1 + i * 0.09)), age: i * 0.8 }));
    const buckets: number[][] = Array.from({ length: LEVELS }, () => []);
    let raf = 0;
    let last = 0;
    let spin = 0.6;
    let mx = 0;
    let lean = 0;

    const draw = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      lean += (mx - lean) * 0.04;
      if (!still) spin += dt * 0.09;

      const w = canvas.width;
      const h = canvas.height;
      const R = Math.min(w * 0.45, h * 0.74);
      const cx = w / 2;
      const cy = h * 0.07 + R;
      const ca = Math.cos(spin + lean);
      const sa = Math.sin(spin + lean);
      const tilt = 0.42;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);

      for (const rp of ripples) {
        rp.age += dt;
        if (rp.age > 4) {
          rp.age = 0;
          rp.at = Math.floor(Math.random() * COUNT * 0.6);
        }
      }
      for (const b of buckets) b.length = 0;

      for (let i = 0; i < COUNT; i++) {
        const x = pts[i * 3];
        const y = pts[i * 3 + 1];
        const z = pts[i * 3 + 2];
        const x1 = x * ca + z * sa;
        const z1 = -x * sa + z * ca;
        const y1 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        if (z2 < 0) continue;
        // lit from the upper left, with a bright limb
        let k = 0.24 + 0.36 * Math.max(0, y1 * 0.75 - x1 * 0.45) + 0.34 * Math.pow(1 - z2, 4);
        for (const rp of ripples) {
          const j = rp.at * 3;
          const dot = x * pts[j] + y * pts[j + 1] + z * pts[j + 2];
          const dist = Math.sqrt(Math.max(0, 2 - 2 * dot));
          const off = Math.abs(dist - rp.age * 0.2);
          if (off < 0.05) k += (1 - off / 0.05) * (1 - rp.age / 4) * 0.9;
        }
        const lvl = Math.min(LEVELS - 1, Math.floor(k * LEVELS));
        buckets[lvl].push(cx + x1 * R, cy - y1 * R);
      }

      ctx.clearRect(0, 0, w, h);
      const size = Math.max(1.5, R / 175);
      buckets.forEach((b, lvl) => {
        ctx.fillStyle = palette[lvl];
        const s = size * (1 + lvl * 0.07);
        for (let i = 0; i < b.length; i += 2) ctx.fillRect(b[i] - s / 2, b[i + 1] - s / 2, s, s);
      });
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const move = (ev: PointerEvent) => {
      mx = (ev.clientX / window.innerWidth - 0.5) * 0.8;
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`sphere-mask ${className}`} />;
}
