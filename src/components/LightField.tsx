"use client";

import { useEffect, useRef } from "react";
import styles from "./LightField.module.css";

/**
 * The page's one interactive idea.
 *
 * A field of data marks already fills the screen, but it sits in the dark.
 * The cursor is a tungsten lamp: only what falls inside its throw becomes
 * legible, and marks lit at the same time wire themselves together into a
 * small graph. Stealth is the mechanic, not just the copy.
 */

type Mark = {
  x: number;
  y: number;
  r: number;
  /** A minority of marks draw as plus ticks so the field reads as data, not stars. */
  tick: boolean;
  /** Per-mark brightness, so the field has texture instead of uniform dots. */
  weight: number;
};

const GAP = 27;
const LINK_DIST_SQ = 2200;
const MAX_DPR = 2;

/** Deterministic jitter — the field looks identical on every load and on the server. */
function makeField(width: number, height: number): Mark[] {
  const marks: Mark[] = [];
  let seed = 20260731;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

  for (let y = GAP * 0.5; y < height; y += GAP) {
    for (let x = GAP * 0.5; x < width; x += GAP) {
      marks.push({
        x: x + (rnd() - 0.5) * GAP * 0.82,
        y: y + (rnd() - 0.5) * GAP * 0.82,
        r: 0.7 + rnd() * 1.5,
        tick: rnd() > 0.87,
        weight: 0.35 + rnd() * 0.65,
      });
    }
  }
  return marks;
}

export default function LightField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!canvas || !cursor) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let radius = 250;
    let marks: Mark[] = [];

    // Eased position trails the raw pointer; `has` stays false until the
    // visitor actually moves, so the lamp drifts on its own before then and
    // on touch devices, where there is no cursor at all.
    const pointer = { x: 0.5, y: 0.44, toX: 0.5, toY: 0.44, has: false };
    let drift = 0;
    let boot = 0;
    let frame = 0;

    function measure() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.max(1, Math.round(width * dpr));
      canvas!.height = Math.max(1, Math.round(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.max(190, Math.min(Math.min(width, height) * 0.46, 320));
      marks = makeField(width, height);
    }

    function draw() {
      // Ease toward the pointer; with reduced motion, snap instead of trail.
      drift += 0.006;
      if (!pointer.has) {
        pointer.toX = 0.5 + Math.cos(drift * 0.9) * 0.24;
        pointer.toY = 0.46 + Math.sin(drift * 1.37) * 0.17;
      }
      const ease = reduceMotion ? 1 : 0.12;
      pointer.x += (pointer.toX - pointer.x) * ease;
      pointer.y += (pointer.toY - pointer.y) * ease;

      // Lamp warms up once on load rather than snapping on.
      boot = reduceMotion ? 1 : Math.min(1, boot + 0.014);
      const warmup = boot * boot;

      const cx = pointer.x * width;
      const cy = pointer.y * height;
      cursor!.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

      ctx!.clearRect(0, 0, width, height);

      // The throw of the lamp: hot core, through amber, out to umber.
      const glow = ctx!.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.28);
      glow.addColorStop(0, `rgba(255, 226, 178, ${0.16 * warmup})`);
      glow.addColorStop(0.3, `rgba(243, 180, 92, ${0.085 * warmup})`);
      glow.addColorStop(0.65, `rgba(122, 74, 28, ${0.035 * warmup})`);
      glow.addColorStop(1, "rgba(8, 9, 13, 0)");
      ctx!.fillStyle = glow;
      ctx!.beginPath();
      ctx!.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx!.fill();

      const lit: Mark[] = [];
      for (const mark of marks) {
        const dx = mark.x - cx;
        const dy = mark.y - cy;
        const distSq = dx * dx + dy * dy;
        if (distSq > radius * radius) continue;

        const t = 1 - Math.sqrt(distSq) / radius;
        const alpha = t * t * mark.weight * warmup;
        if (alpha < 0.015) continue;
        lit.push(mark);

        // Marks run hotter and whiter toward the middle of the throw.
        const heat = Math.min(1, t * 1.5);
        ctx!.fillStyle = `rgba(${(243 + heat * 12) | 0}, ${(180 + heat * 46) | 0}, ${(92 + heat * 86) | 0}, ${alpha})`;

        if (mark.tick) {
          const arm = mark.r * 1.9;
          ctx!.fillRect(mark.x - arm, mark.y - 0.5, arm * 2, 1);
          ctx!.fillRect(mark.x - 0.5, mark.y - arm, 1, arm * 2);
        } else {
          ctx!.beginPath();
          ctx!.arc(mark.x, mark.y, mark.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // Hairlines between close-together lit marks — a graph, not a starfield.
      ctx!.lineWidth = 0.6;
      for (let i = 0; i < lit.length; i++) {
        for (let j = i + 1; j < lit.length; j++) {
          const dx = lit[i].x - lit[j].x;
          const dy = lit[i].y - lit[j].y;
          if (dx * dx + dy * dy > LINK_DIST_SQ) continue;

          const mx = (lit[i].x + lit[j].x) / 2 - cx;
          const my = (lit[i].y + lit[j].y) / 2 - cy;
          const t = 1 - Math.hypot(mx, my) / radius;
          if (t <= 0) continue;

          ctx!.strokeStyle = `rgba(243, 180, 92, ${t * t * 0.19 * warmup})`;
          ctx!.beginPath();
          ctx!.moveTo(lit[i].x, lit[i].y);
          ctx!.lineTo(lit[j].x, lit[j].y);
          ctx!.stroke();
        }
      }

      frame = requestAnimationFrame(draw);
    }

    function track(clientX: number, clientY: number) {
      pointer.toX = clientX / window.innerWidth;
      pointer.toY = clientY / window.innerHeight;
      pointer.has = true;
    }

    const onPointerMove = (e: PointerEvent) => track(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) track(touch.clientX, touch.clientY);
    };
    // Leaving the window hands the lamp back to its idle drift.
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer.has = false;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    document.addEventListener("visibilitychange", onVisibility);

    measure();
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div ref={cursorRef} className={styles.cursor} aria-hidden="true" />
    </>
  );
}
