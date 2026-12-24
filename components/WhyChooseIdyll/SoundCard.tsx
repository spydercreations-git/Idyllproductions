import React, { useEffect, useRef } from 'react';
import { AudioLines, Mic, Music2 } from 'lucide-react';
import { DemoCursor, centreOf, cursorAt, drawCursor } from './DemoCursor';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Deterministic random numbers
let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const NOISE = Array.from({ length: 400 }, () => rnd());

const SPEECH = [
  [0.1, 0.4],
  [0.52, 0.88]
];

const vo = (x: number) => {
  let a = 0;
  for (const [s, e] of SPEECH) {
    a = Math.max(a, clamp((x - s) / 0.02) * clamp((e - x) / 0.02));
  }
  return a;
};

// `depth` is how far the cursor has pulled the music down (0 to 1)
let depth = 1;
const duck = (x: number) => {
  let d = 0;
  for (const [s, e] of SPEECH) {
    d = Math.max(d, clamp((x - s + 0.04) / 0.04) * clamp((e + 0.04 - x) / 0.04));
  }
  return 1 - 0.62 * d * depth;
};

// Where on the music lane the cursor grabs the volume line
const GRAB_X = 0.26;
const GRAB_AT = 900;
const DROP_AT = 1700;
const PLAY_AT = 2300;
const LOOP = 8800;
const LANE_H = 34;
const LANE_GAP = 8;
const easeInOut = (p: number) => p * p * (3 - 2 * p);

const HITS = [
  { x: 0.04, a: 0.9, w: 0.05 },
  { x: 0.47, a: 0.7, w: 0.04 },
  { x: 0.92, a: 1, w: 0.06 }
];

const voA = (x: number) =>
  vo(x) * (0.3 + 0.7 * Math.abs(Math.sin(x * 95)) * (0.5 + 0.5 * NOISE[Math.floor(x * 399)]));

const fxA = (x: number) => {
  let a = 0;
  for (const h of HITS) {
    if (x >= h.x && x < h.x + h.w) {
      a = Math.max(a, h.a * Math.exp((-(x - h.x) / h.w) * 4));
    }
  }
  return a;
};

const muA = (x: number) => duck(x) * (0.45 + 0.25 * NOISE[(Math.floor(x * 399) + 137) % 400]);

const LANES = [{ f: voA }, { f: fxA }, { f: muA }];

interface SoundCardProps {
  isVisibleOnScroll?: boolean;
}

export const SoundCard = React.forwardRef<HTMLDivElement, SoundCardProps>(
  ({ isVisibleOnScroll = true }, forwardedRef) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const vizRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const chipRef = useRef<HTMLSpanElement>(null);
    const mlRef = useRef<HTMLElement>(null);
    const mrRef = useRef<HTMLElement>(null);

    const setCardRef = (node: HTMLDivElement | null) => {
      cardRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    };

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let lvl = 0;

    const updateSize = () => {
      if (!cv) return;
      const rect = cv.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      W = rect.width;
      H = rect.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rr = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, w, h, r);
      } else {
        ctx.rect(x, y, w, h);
      }
    };

    const renderFrame = (t: number) => {
      if (!W || !H) return;
      const play = clamp((t - PLAY_AT) / 5600);
      // Pulled down by the cursor, then released again as the loop ends
      depth = easeInOut(clamp((t - GRAB_AT - 100) / (DROP_AT - GRAB_AT - 100))) * (1 - easeInOut(clamp((t - 8200) / 500)));
      const db = Math.round(9 * depth);
      if (chipRef.current) chipRef.current.textContent = db ? `Music −${db} dB under voice` : 'Music 0 dB';

      const off = centreOf(cv, vizRef.current);
      const left = off.x - W / 2;
      const topY = off.y - H / 2;
      const lineY = topY + 2 * (LANE_H + LANE_GAP) + 5 + (1 - duck(GRAB_X)) * (LANE_H - 14);
      const grab = { x: left + W * GRAB_X, y: lineY };
      const home = { x: left + W * 0.55, y: topY + H + 8 };
      const stops = [
        { t: 0, ...home },
        { t: GRAB_AT, ...grab, click: true },
        { t: DROP_AT, ...grab },
        { t: PLAY_AT, x: left + 2, y: topY + 4, click: true },
        { t: PLAY_AT + 1100, ...home },
        { t: LOOP, ...home }
      ];
      const held = t >= GRAB_AT && t < DROP_AT;
      drawCursor(cursorRef.current, t, held ? grab : cursorAt(t, stops, 700), stops, held);

      // Colors matching the brand palette
      const C = {
        lane: '#F7F8FA',
        acc: '#FF8156',
        acc2: '#FF9A57',
        mute: '#D3D8E0',
        fg: '#0F172A',
        fg2: '#4B5565'
      };

      ctx.clearRect(0, 0, W, H);
      const LH = LANE_H;
      const GAP = LANE_GAP;
      const step = 3;

      LANES.forEach((ln, li) => {
        const y0 = li * (LH + GAP);
        const mid = y0 + LH / 2;

        ctx.fillStyle = C.lane;
        rr(0, y0, W, LH, 7);
        ctx.fill();

        const col = li === 0 ? C.acc : li === 1 ? C.acc2 : C.fg2;

        for (let px = 4; px < W - 4; px += step) {
          const x = px / W;
          const a = ln.f(x);
          if (a < 0.02) continue;
          const h = Math.max(1.5, a * (LH - 8));
          ctx.fillStyle = x <= play ? col : C.mute;
          ctx.globalAlpha = x <= play ? 1 : 0.9;
          ctx.fillRect(px, mid - h / 2, 1.8, h);
        }
        ctx.globalAlpha = 1;

        if (li === 2) {
          ctx.beginPath();
          for (let px = 0; px <= W; px += 2) {
            const y = y0 + 5 + (1 - duck(px / W)) * (LH - 14);
            if (px) ctx.lineTo(px, y);
            else ctx.moveTo(px, y);
          }
          ctx.strokeStyle = C.acc;
          ctx.lineWidth = 1.4;
          ctx.globalAlpha = 0.9;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      });

      const phx = play * W;
      ctx.fillStyle = C.fg;
      ctx.fillRect(phx - 0.75, 0, 1.5, H);
      ctx.beginPath();
      ctx.moveTo(phx - 4, 0);
      ctx.lineTo(phx + 4, 0);
      ctx.lineTo(phx, 6);
      ctx.fill();

      const target = play < 1 ? Math.max(voA(play), fxA(play), muA(play) * 0.8) : 0;
      lvl += (target - lvl) * 0.25;

      if (mlRef.current) {
        mlRef.current.style.height = `${8 + lvl * 88}%`;
      }
      if (mrRef.current) {
        mrRef.current.style.height = `${6 + lvl * 84 * (0.9 + 0.1 * Math.sin(t / 90))}%`;
      }
    };

    let currentT = 0;
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      renderFrame(prefersReducedMotion ? 6000 : currentT);
    });
    resizeObserver.observe(cv);

    if (prefersReducedMotion) {
      renderFrame(6000);
      return () => {
        resizeObserver.disconnect();
      };
    }

    let isIntersecting = false;
    let rafId: number;
    let last = performance.now();

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          isIntersecting = entry.isIntersecting;
          if (isIntersecting) {
            last = performance.now();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    renderFrame(0);

    const tick = (now: number) => {
      if (isIntersecting) {
        const dt = Math.max(0, Math.min(64, now - last));
        currentT = (currentT + dt) % LOOP;
        renderFrame(currentT);
      }
      last = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      resizeObserver.disconnect();
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={setCardRef}
      className="why-card-wrap w-full"
      style={{
        transform: isVisibleOnScroll ? 'translateY(0)' : 'translateY(40px)',
        opacity: isVisibleOnScroll ? 1 : 0,
        transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1), opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: '300ms'
      }}
    >
      <div
        className="h-full">
        <div className="why-card-inner w-full h-full flex flex-col justify-between">
          {/* Animation View - Sound Design & Motion */}
          <div ref={vizRef} className="why-viz snd" aria-hidden="true">
            <div className="lanes-l">
              <div className="lane-tag">
                <b><Mic /></b>
                <span className="mono">Voice</span>
              </div>
              <div className="lane-tag">
                <b><AudioLines /></b>
                <span className="mono">SFX</span>
              </div>
              <div className="lane-tag">
                <b><Music2 /></b>
                <span className="mono">Music</span>
              </div>
            </div>
            <div className="snd-canvas">
              <canvas ref={canvasRef} />
            </div>
            <div className="meter">
              <i>
                <u ref={mlRef} />
              </i>
              <i>
                <u ref={mrRef} />
              </i>
            </div>
            <div className="snd-foot">
              <span className="mono">Mix · auto ducking</span>
              <span ref={chipRef} className="chip">Music −9 dB under voice</span>
            </div>
            <DemoCursor ref={cursorRef} />
          </div>

          <div>
            <h3 className="font-sf-pro text-2xl sm:text-3xl font-semibold text-slate-900 mb-3 tracking-tight">
              Sound Design & Motion
            </h3>
            <p className="font-sf-pro text-[17px] sm:text-lg text-slate-600 leading-relaxed font-normal">
              Immersive audio and smooth motion graphics that enhance the story without overwhelming.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
);
SoundCard.displayName = 'SoundCard';
