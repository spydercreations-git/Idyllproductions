import React, { useCallback, useEffect, useRef, useState } from 'react';
import './ProcessStage.css';

// One set of clips moves through all four steps
const clip = (name: string) => `/process/${name}`;

interface Box { x: number; y: number; w: number; h: number }
// The stage is 16:9, so a box with equal w and h (in %) is 16:9 as well
const box = (x: number, y: number, w: number, h = w): Box => ({ x, y, w, h });

interface Shot {
  src: string;
  sheet: Box; // step 1: everything you send
  board?: Box; // step 2: the ones we pick, in order
  strip?: Box; // step 3: on the timeline
  order?: number;
}

const SHOTS: Shot[] = [
  { src: clip('slate'), sheet: box(0, 16.2, 32) },
  { src: clip('kitchen'), sheet: box(34, 16.2, 32), board: box(6, 5.2, 43), strip: box(0, 83, 22, 17), order: 0 },
  { src: clip('plaid-wide'), sheet: box(68, 16.2, 32) },
  { src: clip('shirt'), sheet: box(0, 51.8, 32), board: box(6, 51.8, 43), strip: box(56, 83, 18, 17), order: 2 },
  { src: clip('curly'), sheet: box(34, 51.8, 32), board: box(51, 5.2, 43), strip: box(22.3, 83, 33.4, 17), order: 1 },
  { src: clip('plaid'), sheet: box(68, 51.8, 32), board: box(51, 51.8, 43), strip: box(74.3, 83, 25.7, 17), order: 3 },
];
const PICKED = SHOTS.filter(s => s.order !== undefined).sort((a, b) => a.order! - b.order!);
const FINAL = 2; // the picked shot shown in every size at the end
const ROLES = ['Hook', 'Story', 'Point', 'Payoff'];
const CUTS = [0.22, 0.56, 0.74, 1];

const Clip: React.FC<{ src: string; group: string; style?: React.CSSProperties }> = ({ src, group, style }) => (
  <video data-group={group} src={`${src}.mp4`} poster={`${src}.jpg`} muted loop playsInline preload="none" style={style} />
);

const EDIT_VIEW = box(13, 0, 74);
const FORMATS = [
  { name: 'YouTube', at: box(0, 44, 44), pos: '50% 50%' },
  { name: 'Instagram', at: box(46.9, 30, 26.1, 58), pos: '73% 50%' },
  { name: 'TikTok', at: box(76, 12, 24, 76), pos: '73% 50%' },
];

const STEPS = [
  { title: 'Share your footage', text: 'Send everything you shot, plus a short brief. Messy is fine.', ms: 4200 },
  { title: 'We plan the edit', text: 'We pick the best shots and put them in order, starting with the hook.', ms: 4400 },
  { title: 'We cut it', text: 'Cuts, colour, captions and sound, so people keep watching.', ms: 7200 },
  { title: 'You post it', text: 'You get the finished video in every size you need.', ms: 5000 },
];
const EDIT_FROM = 1500;
const EDIT_FOR = 5200;

const place = (b: Box): React.CSSProperties => ({ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` });

const ProcessStage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<(HTMLElement | null)[]>([]);
  const clock = useRef({ step: 0, t: 0 });
  const [step, setStep] = useState(0);
  const [cut, setCut] = useState(0);
  const [arrived, setArrived] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const draw = useCallback(() => {
    const { step: s, t } = clock.current;
    fillRefs.current.forEach((el, i) => {
      if (el) el.style.transform = `scaleY(${i === s ? Math.min(1, t / STEPS[s].ms) : 0})`;
    });
    const p = s === 2 ? Math.min(1, Math.max(0, (t - EDIT_FROM) / EDIT_FOR)) : 0;
    if (headRef.current) headRef.current.style.left = `${p * 100}%`;
    setCut(CUTS.findIndex(end => p <= end));
  }, []);

  const goTo = useCallback((next: number) => {
    clock.current = { step: next, t: 0 };
    setStep(next);
    draw();
  }, [draw]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setArrived(true);
      return;
    }
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const c = clock.current;
      c.t += Math.min(64, Math.max(0, now - last));
      last = now;
      if (c.t >= STEPS[c.step].ms) goTo((c.step + 1) % STEPS.length);
      else draw();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      setOnScreen(e.isIntersecting);
      if (!e.isIntersecting) return;
      setArrived(true);
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [draw, goTo]);

  // Only the clips this step needs are playing
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const shown = step === 3 ? FINAL : cut;
    const wanted = [['extra', 'picked'], ['picked'], [`view-${shown}`], [`view-${shown}`, 'copy']][step];
    root.querySelectorAll('video').forEach(v => {
      const play = onScreen && wanted.includes(v.dataset.group!);
      if (!play) {
        v.pause();
        return;
      }
      if (step >= 2 && v.readyState > 0) v.currentTime = 0; // each cut starts fresh, and the sizes stay in sync
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [step, cut, onScreen]);

  // Fetch the clips once the section is near, so no step starts blank
  useEffect(() => {
    if (arrived && onScreen) rootRef.current?.querySelectorAll('video').forEach(v => { v.preload = 'auto'; });
  }, [arrived, onScreen]);

  return (
    <div ref={rootRef} className="process" data-step={step + 1} data-arrived={arrived || undefined}>
      <div className="process-stage" aria-hidden="true">
        {SHOTS.map((shot, i) => {
          const at = (step === 1 && shot.board) || (step >= 2 && shot.strip) || shot.sheet;
          const gone = (step >= 1 && shot.order === undefined) || step === 3;
          return (
            <div
              key={i}
              className={`shot ${gone ? 'gone' : ''} ${step === 2 && shot.order === cut ? 'live' : ''}`}
              style={{ ...place(at), transitionDelay: `${(shot.order ?? i) * (step === 0 ? 70 : 60)}ms` }}
            >
              <Clip src={shot.src} group={shot.order === undefined ? 'extra' : 'picked'} />
              {shot.order !== undefined && <span className="role">{ROLES[shot.order]}</span>}
            </div>
          );
        })}

        {/* The edit itself: shows whichever shot the playhead is on */}
        <div className="view" style={place(step === 3 ? FORMATS[0].at : EDIT_VIEW)}>
          {PICKED.map((shot, i) => (
            <Clip key={shot.src} src={shot.src} group={`view-${i}`} style={{ opacity: (step === 3 ? FINAL : cut) === i ? 1 : 0 }} />
          ))}
          <div className="ungraded" />
        </div>

        {FORMATS.slice(1).map((f, i) => (
          <div key={f.name} className="copy" style={{ ...place(step === 3 ? f.at : EDIT_VIEW), transitionDelay: `${(i + 1) * 90}ms` }}>
            <Clip src={PICKED[FINAL].src} group="copy" style={{ objectPosition: f.pos }} />
          </div>
        ))}
        {FORMATS.map((f, i) => (
          <span key={f.name} className="format" style={{ left: `${f.at.x}%`, transitionDelay: step === 3 ? `${650 + i * 90}ms` : '0ms' }}>
            {f.name}
          </span>
        ))}

        <div className="playhead-track"><div ref={headRef} className="head" /></div>
      </div>

      <ol className="process-steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button type="button" onClick={() => goTo(i)} aria-current={step === i ? 'step' : undefined}>
              <span className="track"><i ref={el => { fillRefs.current[i] = el; }} /></span>
              <span className="title">{s.title}</span>
              <span className="text">{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ProcessStage;
