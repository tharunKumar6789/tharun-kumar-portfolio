import { useEffect, useRef } from 'react';

/**
 * Interactive dot field. Dots brighten, tint and gently part around the pointer,
 * with a slow ambient wave. Runs only while visible; static under reduced motion.
 */
export default function DotField({ gap = 26, radius = 170, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none), (pointer: coarse)').matches; // static on touch devices
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, t = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2, oy = (h - (rows - 1) * gap) / 2;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = ox + i * gap, y = oy + j * gap;
          const wave = reduce ? 0 : (Math.sin(i * 0.35 + t) + Math.cos(j * 0.3 + t * 0.8)) * 0.5;
          const dx = x - pointer.x, dy = y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const k = Math.max(0, 1 - d / radius); // 0..1 proximity
          if (k > 0) { x += (dx / (d || 1)) * k * 6; y += (dy / (d || 1)) * k * 6; }
          const a = 0.07 + wave * 0.025 + k * k * 0.75;
          // blue → violet tint across the field, white-ish near pointer
          const mix = i / cols;
          const r = Math.round(110 + mix * 57 + k * 80), g = Math.round(139 - mix * 0 + k * 80), b = 255;
          ctx.fillStyle = `rgba(${Math.min(r, 255)},${Math.min(g, 255)},${b},${a})`;
          const s = 1 + k * 1.4;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
    };

    const loop = () => {
      t += 0.012;
      draw();
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left; pointer.ty = e.clientY - r.top;
      if (pointer.x < -9000) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
    };
    const onLeave = () => { pointer.tx = pointer.ty = -9999; };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    start();
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', start);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', start);
    };
  }, [gap, radius]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
