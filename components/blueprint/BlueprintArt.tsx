"use client";

import { useEffect, useRef } from "react";

/**
 * 3D blueprint wireframe: isometric building blocks rotating slowly on a
 * turntable over a drafted ground grid. Tiny custom projector (rotateY +
 * tilt + perspective) driving SVG lines — no libraries, GPU-cheap.
 * Static sheet furniture (border, compass, title block) stays 2D on top.
 * Decorative only; disabled under prefers-reduced-motion.
 */

type Pt = [number, number, number]; // x right, y up, z toward viewer
type Seg = [Pt, Pt];

function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Seg[] {
  const c: Pt[] = [
    [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
    [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
  ];
  const idx: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return idx.map(([a, b]) => [c[a], c[b]]);
}

function loop(y: number, x0: number, x1: number, z0: number, z1: number): Seg[] {
  const pts: Pt[] = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  return [
    [pts[0], pts[1]], [pts[1], pts[2]], [pts[2], pts[3]], [pts[3], pts[0]],
  ];
}

const segments: Seg[] = [
  // main tower
  ...box(-1.6, 1.6, 0, 3.2, -1, 1),
  // roof slab
  ...box(-1.85, 1.85, 3.2, 3.45, -1.25, 1.25),
  // side wing
  ...box(1.6, 2.9, 0, 2, -0.8, 0.8),
  // floor plates on tower
  ...loop(1.07, -1.6, 1.6, -1, 1),
  ...loop(2.13, -1.6, 1.6, -1, 1),
  // front mullions (z = front face), per floor
  ...[-0.8, 0, 0.8].flatMap((x) => [
    [[x, 0, 1], [x, 1.07, 1], [x, 2.13, 1], [x, 3.2, 1]].reduce<Seg[]>(
      (acc, p, i, arr) => (i === 0 ? acc : [...acc, [arr[i - 1], p] as Seg]),
      [],
    ),
  ].flat()),
  // wing mullions
  ...[2.05, 2.5].flatMap((x) => [
    [[x, 0, 0.8], [x, 1, 0.8], [x, 2, 0.8]].reduce<Seg[]>(
      (acc, p, i, arr) => (i === 0 ? acc : [...acc, [arr[i - 1], p] as Seg]),
      [],
    ),
  ].flat()),
  // ground grid
  ...Array.from({ length: 9 }, (_, i) => -4 + i).flatMap((v) => [
    [[v, 0, -3], [v, 0, 3]] as Seg,
    [[-4, 0, v * 0.75], [4, 0, v * 0.75]] as Seg,
  ]),
  // dimension line under the front face
  [[-1.6, -0.35, 1.6], [1.6, -0.35, 1.6]] as Seg,
  [[-1.6, -0.5, 1.6], [-1.6, -0.2, 1.6]] as Seg,
  [[1.6, -0.5, 1.6], [1.6, -0.2, 1.6]] as Seg,
  [[0, -0.5, 1.6], [0, -0.2, 1.6]] as Seg,
  // vertical center axis (dashed via CSS class on its element index below)
  [[0, -0.6, 0], [0, 4.1, 0]] as Seg,
];
const AXIS_INDEX = segments.length - 1;

const CX = 800;
const CY = 605;
const SCALE = 92;
const FOCAL = 7;
const TILT = -0.42;

function project([x, y, z]: Pt, angle: number): [number, number] {
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const x1 = x * cosA + z * sinA;
  const z1 = -x * sinA + z * cosA;
  const cosT = Math.cos(TILT);
  const sinT = Math.sin(TILT);
  const y2 = y * cosT - z1 * sinT;
  const z2 = y * sinT + z1 * cosT;
  const s = FOCAL / (FOCAL + z2);
  return [CX + x1 * SCALE * s, CY - y2 * SCALE * s];
}

export default function BlueprintArt() {
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const draw = (angle: number) => {
      segments.forEach((seg, i) => {
        const el = lineRefs.current[i];
        if (!el) return;
        const [x1, y1] = project(seg[0], angle);
        const [x2, y2] = project(seg[1], angle);
        el.setAttribute("x1", x1.toFixed(1));
        el.setAttribute("y1", y1.toFixed(1));
        el.setAttribute("x2", x2.toFixed(1));
        el.setAttribute("y2", y2.toFixed(1));
      });
    };
    if (reduce) {
      draw(0.6);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      // Gentle turntable oscillation: swing -28deg..+28deg every 18s, plus float bob via CY handled in CSS drift wrapper.
      draw(0.6 + Math.sin(t * ((2 * Math.PI) / 18)) * 0.5);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="h-full w-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.5"
      >
        {/* Sheet border (double rule) */}
        <rect x="36" y="36" width="1528" height="828" />
        <rect x="48" y="48" width="1504" height="804" strokeOpacity="0.7" />

        {/* 3D wireframe (updated per frame) */}
        {segments.map((_, i) => (
          <line
            key={i}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            className={i === AXIS_INDEX ? "blueprint-dash" : undefined}
            strokeOpacity={i === AXIS_INDEX ? 0.6 : i >= segments.length - 5 ? 0.7 : i >= segments.length - 23 ? 0.3 : 0.85}
          />
        ))}

        {/* Compass rose (top right) */}
        <g strokeOpacity="0.85">
          <circle cx="1460" cy="150" r="62" />
          <circle cx="1460" cy="150" r="44" strokeOpacity="0.6" />
          <path d="M1460 88 L1472 150 L1460 212 L1448 150 Z" fill="rgba(255,255,255,0.35)" stroke="none" />
          <path d="M1398 150 L1460 138 L1522 150 L1460 162 Z" fill="rgba(255,255,255,0.2)" stroke="none" />
        </g>

        {/* Title block (bottom right) */}
        <g strokeOpacity="0.8">
          <rect x="1220" y="720" width="320" height="110" />
          <line x1="1220" y1="757" x2="1540" y2="757" strokeOpacity="0.6" />
          <line x1="1220" y1="794" x2="1540" y2="794" strokeOpacity="0.6" />
          <line x1="1380" y1="757" x2="1380" y2="830" strokeOpacity="0.6" />
        </g>

        <g fill="rgba(255,255,255,0.75)" stroke="none" fontFamily="ui-monospace, monospace" fontSize="21" letterSpacing="3">
          <text x="1452" y="118">N</text>
          <text x="1240" y="748" textLength="150" lengthAdjust="spacingAndGlyphs">SALESFORCE CAMPUS CLUB</text>
          <text x="1240" y="785" textLength="150" lengthAdjust="spacingAndGlyphs">DWG NO. SCC-001</text>
          <text x="1240" y="822" textLength="150" lengthAdjust="spacingAndGlyphs">SCALE 1:100</text>
          <text x="1396" y="748" textLength="70" lengthAdjust="spacingAndGlyphs">REV A</text>
          <text x="1396" y="785">2026</text>
        </g>
      </svg>

      {/* Drafting grid under the sheet art */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px, 72px 72px, 14px 14px, 14px 14px",
        }}
      />
    </div>
  );
}
