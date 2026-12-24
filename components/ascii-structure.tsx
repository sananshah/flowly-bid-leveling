"use client";

import { useEffect, useRef } from "react";

type P3 = [number, number, number];
type Edge = [P3, P3];

const CHARS = "░▒▓█▀▄▌▐│─┤├┴┬╭╮╰╯";

/** Steel frame: 3 bays by 2 bays, 5 floors, with one braced bay. */
function frame(): Edge[] {
  const xs = [-0.78, -0.26, 0.26, 0.78];
  const zs = [-0.5, 0, 0.5];
  const ys = [-0.95, -0.55, -0.15, 0.25, 0.65, 1.05];
  const edges: Edge[] = [];
  for (const x of xs) for (const z of zs) edges.push([[x, ys[0], z], [x, ys[ys.length - 1], z]]);
  for (const y of ys.slice(1)) {
    for (const z of zs) edges.push([[xs[0], y, z], [xs[3], y, z]]);
    for (const x of xs) edges.push([[x, y, zs[0]], [x, y, zs[2]]]);
  }
  for (let i = 0; i < ys.length - 1; i++) {
    edges.push([[xs[1], ys[i], 0.5], [xs[2], ys[i + 1], 0.5]]);
    edges.push([[xs[2], ys[i], 0.5], [xs[1], ys[i + 1], 0.5]]);
  }
  return edges;
}

/** Tower crane: lattice mast, jib, counter-jib, pendant lines and a hanging load. */
function crane(): Edge[] {
  const m = 0.09;
  const edges: Edge[] = [];
  const corners: [number, number][] = [[-m, -m], [m, -m], [m, m], [-m, m]];
  for (const [x, z] of corners) edges.push([[x, -1.05, z], [x, 0.62, z]]);
  for (let i = 0; i < 9; i++) {
    const y = -1.05 + i * 0.185;
    corners.forEach(([x, z], c) => {
      const [nx, nz] = corners[(c + 1) % 4];
      edges.push([[x, y, z], [nx, y + 0.185, nz]]);
    });
  }
  edges.push([[-0.5, 0.62, -m], [1.15, 0.62, -m]], [[-0.5, 0.62, m], [1.15, 0.62, m]], [[-0.4, 0.74, 0], [1.1, 0.74, 0]]);
  for (let x = -0.4; x < 1.1; x += 0.15) edges.push([[x, 0.62, m], [x + 0.075, 0.74, 0]], [[x + 0.075, 0.74, 0], [x + 0.15, 0.62, -m]]);
  edges.push([[0, 0.62, 0], [0, 1.02, 0]], [[0, 1.02, 0], [0.8, 0.74, 0]], [[0, 1.02, 0], [-0.45, 0.66, 0]]);
  edges.push([[-0.5, 0.62, 0], [-0.5, 0.4, 0]], [[-0.36, 0.62, 0], [-0.36, 0.4, 0]], [[-0.5, 0.4, 0], [-0.36, 0.4, 0]]);
  edges.push([[0.85, 0.62, 0], [0.85, -0.2, 0]], [[0.7, -0.2, 0], [1, -0.2, 0]], [[0.7, -0.27, 0], [1, -0.27, 0]]);
  return edges;
}

/** Slowly turning structure drawn in block characters. Runs only while on screen; one still frame with reduced motion. */
export function AsciiStructure({ shape, fontSize = 12, step = 0.045 }: { shape: "frame" | "crane"; fontSize?: number; step?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const pts: P3[] = [];
    for (const [a, b] of shape === "frame" ? frame() : crane()) {
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step));
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
      }
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0.6;
    let onScreen = true;
    let raf = 0;
    let last = 0;
    let w = 0;
    let h = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const scale = Math.min(w, h) * (shape === "frame" ? 0.385 : 0.44);
      const [cy, sy, cx, sx] = [Math.cos(angle), Math.sin(angle), Math.cos(0.26), Math.sin(0.26)];
      for (const [x, y, z] of pts) {
        const rx = x * cy - z * sy;
        const rz = x * sy + z * cy;
        const ry = y * cx - rz * sx;
        const depth = Math.min(1, Math.max(0, (y * sx + rz * cx + 1.1) / 2.2));
        ctx.fillStyle = `rgba(20, 16, 12, ${0.12 + depth * 0.7})`;
        ctx.fillText(CHARS[Math.floor(depth * (CHARS.length - 1))], w / 2 + rx * scale, h / 2 - ry * scale);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!onScreen || document.hidden) return;
      // About 30 fps is plenty for a slow turn.
      if (now - last > 32) {
        angle += Math.min(now - last, 100) * 0.00022;
        last = now;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (still || raf || !onScreen || document.hidden || w === 0) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (w) draw();
      start();
    });
    resize.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      start();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", start);

    return () => {
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
      cancelAnimationFrame(raf);
    };
  }, [shape, fontSize, step]);

  return <canvas ref={ref} aria-hidden="true" className="block w-full h-full" />;
}
