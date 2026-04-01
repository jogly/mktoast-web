import { useCallback, useEffect, useRef } from "react";
import { useTheme } from "../../lib/theme";
import starmap from "../../assets/starmap.json";

/** Size in CSS pixels for each tier: tiny, medium, bright */
const GLOW_RADIUS = [3, 5, 8];
const CORE_RADIUS = [0.4, 0.7, 1.1];

/**
 * Cheap smooth pseudo-noise: layered sines at irrational frequency ratios.
 * Returns 0–1. Each star gets a unique phase offset so they're uncorrelated.
 */
function shimmer(t: number, seed: number): number {
  const s = seed * 137.5; // golden-angle offset
  const a = Math.sin(t * 0.7 + s) * 0.35;
  const b = Math.sin(t * 1.3 + s * 0.73) * 0.25;
  const c = Math.sin(t * 2.1 + s * 0.41) * 0.15;
  return Math.max(0, Math.min(1, 0.5 + a + b + c));
}

/**
 * Occasional glint: a brief spike that decays quickly.
 * Returns 0–1 (0 most of the time, spikes to 1 rarely).
 */
function glint(t: number, seed: number): number {
  // Each star "fires" a glint at pseudo-random intervals (~every 6–14s)
  const period = 6 + (seed % 8);
  const phase = ((t + seed * 3.7) % period) / period; // 0→1 over each period
  // Spike at phase ~0.5, sharp gaussian-ish pulse
  const d = (phase - 0.5) * 20;
  return Math.exp(-d * d);
}

export function StarField() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, time: number) => {
      ctx.clearRect(0, 0, w, h);

      const dpr = window.devicePixelRatio || 1;

      for (let i = 0; i < starmap.length; i++) {
        const star = starmap[i];
        const cx = (star.x / 100) * w;
        const cy = (star.y / 100) * h;

        const t = time * 0.001; // seconds
        const brightness = shimmer(t, i);
        const g = glint(t, i);

        // Combined alpha: base shimmer + additive glint
        const alpha = Math.min(1, brightness * 0.7 + g * 0.8);
        if (alpha < 0.05) continue;

        const glowR = GLOW_RADIUS[star.size] * dpr;
        const coreR = CORE_RADIUS[star.size] * dpr;

        // Warm white: slight yellow shift for larger/brighter stars
        const warmth = star.size * 8 + g * 15;
        const r = 230 + warmth * 0.3;
        const gb = 225 + warmth * 0.1;
        const b = 245 - warmth * 0.2;

        // Draw soft glow
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
        grad.addColorStop(0, `rgba(${r}, ${gb}, ${b}, ${alpha})`);
        grad.addColorStop(0.3, `rgba(${r}, ${gb}, ${b}, ${alpha * 0.4})`);
        grad.addColorStop(1, `rgba(${r}, ${gb}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Draw bright core
        ctx.fillStyle = `rgba(255, 255, 252, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();

        // Glint cross (only when glint is active)
        if (g > 0.15) {
          const crossLen = glowR * (1.2 + g * 1.5);
          const crossAlpha = g * alpha * 0.5;
          ctx.strokeStyle = `rgba(${r}, ${gb}, ${b}, ${crossAlpha})`;
          ctx.lineWidth = 0.5 * dpr;
          ctx.beginPath();
          ctx.moveTo(cx - crossLen, cy);
          ctx.lineTo(cx + crossLen, cy);
          ctx.moveTo(cx, cy - crossLen);
          ctx.lineTo(cx, cy + crossLen);
          ctx.stroke();
        }
      }
    },
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    let running = true;
    const loop = (time: number) => {
      if (!running) return;
      draw(ctx, canvas.width, canvas.height, time);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-1000"
      style={{ opacity: isDark ? 1 : 0, width: "100%", height: "100%" }}
      aria-hidden
    />
  );
}
