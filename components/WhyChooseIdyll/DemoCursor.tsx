import React from 'react';

/** A place the demo cursor should be at time `t` (ms). `click` presses the button on arrival. */
export interface CursorStop {
  t: number;
  x: number;
  y: number;
  click?: boolean;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Slow start, fast middle, slow stop: how a real hand moves a mouse
const glide = (p: number) => p * p * p * (p * (p * 6 - 15) + 10);

/** Position at time `t`. The cursor waits at each stop, then takes up to `move` ms to reach the next one. */
export const cursorAt = (t: number, stops: CursorStop[], move = 620) => {
  let i = stops.findIndex(s => t < s.t);
  if (i === -1) i = stops.length;
  if (i === 0) return { x: stops[0].x, y: stops[0].y };
  const from = stops[i - 1];
  const to = stops[i];
  if (!to) return { x: from.x, y: from.y };

  const dur = Math.min(move, to.t - from.t);
  const p = clamp((t - (to.t - dur)) / dur);
  const e = glide(p);
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  // A slight curve, so it never travels like a robot in a straight line
  const bend = Math.sin(Math.PI * e) * 0.07;
  return { x: from.x + dx * e - dy * bend, y: from.y + dy * e + dx * bend };
};

/** Move the cursor element and play its click for any stop marked `click`. */
export const drawCursor = (
  el: HTMLElement | null,
  t: number,
  pos: { x: number; y: number },
  stops: CursorStop[],
  held = false
) => {
  if (!el) return;
  let press = held ? 1 : 0;
  let ring = 1;
  for (const s of stops) {
    if (!s.click) continue;
    const d = t - s.t;
    if (d > -90 && d < 170) press = Math.max(press, d < 0 ? 1 + d / 90 : 1 - d / 170);
    if (d >= 0 && d < 520) ring = d / 520;
  }
  el.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0)`;
  const arrow = el.firstElementChild as HTMLElement | null;
  const pulse = el.lastElementChild as HTMLElement | null;
  if (arrow) arrow.style.transform = `scale(${1 - 0.16 * press})`;
  if (pulse) {
    pulse.style.opacity = `${ring < 1 ? 0.45 * (1 - ring) : 0}`;
    pulse.style.transform = `scale(${0.3 + 0.7 * (1 - Math.pow(1 - ring, 3))})`;
  }
};

/** Centre of `el` measured inside `box`. */
export const centreOf = (el: Element | null | undefined, box: Element | null) => {
  if (!el || !box) return { x: 0, y: 0 };
  const a = el.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
};

export const DemoCursor = React.forwardRef<HTMLDivElement>((_, ref) => (
  <div ref={ref} className="demo-cursor">
    <svg viewBox="0 0 20 22" width="25" height="27.5">
      <path
        d="M1.6 1.5 L17.6 9.6 L10.5 12 L7.2 19 Z"
        fill="#0F172A"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
    <i />
  </div>
));
DemoCursor.displayName = 'DemoCursor';
