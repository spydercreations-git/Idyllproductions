import React, { useEffect, useRef } from 'react';
import { DemoCursor, centreOf, cursorAt, drawCursor } from './DemoCursor';

const STATES = [
  { c: 'f-yt', w: 356, h: 200, r: '16:9' },
  { c: 'f-tt', w: 112, h: 200, r: '9:16' },
  { c: 'f-ig', w: 160, h: 200, r: '4:5' }
];

// reframe-demo.mp4 holds three people back to back, one per platform, each this long
const CLIP = 58 / 24;

const TABS = ['YouTube', 'TikTok', 'Instagram'];

interface ReframeCardProps {
  isVisibleOnScroll?: boolean;
}

export const ReframeCard = React.forwardRef<HTMLDivElement, ReframeCardProps>(
  ({ isVisibleOnScroll = true }, forwardedRef) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const vizRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const heartRef = useRef<SVGSVGElement>(null);
    const barRef = useRef<HTMLElement>(null);
    const ratioRef = useRef<HTMLSpanElement>(null);
    const tabRefs = useRef<(HTMLSpanElement | null)[]>([]);

    const setCardRef = (node: HTMLDivElement | null) => {
      cardRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rfIdx = -1;

    const renderFrame = (t: number) => {
      const i = Math.min(2, Math.floor(t / CLIP));
      if (i === 0 && barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, t / CLIP)})`;
      }

      // Every platform change is the cursor clicking that tab
      const ms = t * 1000;
      const clip = CLIP * 1000;
      const tab = (j: number) => {
        const c = centreOf(tabRefs.current[j], vizRef.current);
        return { x: c.x + 8, y: c.y + 3 };
      };
      const likeAt = clip + 1350;
      const stops = [
        { t: 0, ...tab(0), click: true },
        { t: clip, ...tab(1), click: true },
        { t: likeAt, ...centreOf(heartRef.current, vizRef.current), click: true },
        { t: clip * 2, ...tab(2), click: true },
        { t: clip * 3, ...tab(0), click: true }
      ];
      drawCursor(cursorRef.current, ms, cursorAt(ms, stops, 650), stops);
      heartRef.current?.classList.toggle('liked', ms >= likeAt && ms < clip * 2);

      if (i === rfIdx) return;
      rfIdx = i;
      const s = STATES[i];

      if (frameRef.current) {
        frameRef.current.className = `frame ${s.c}`;
        frameRef.current.style.width = `${s.w}px`;
        frameRef.current.style.height = `${s.h}px`;
      }
      if (ratioRef.current) {
        ratioRef.current.textContent = s.r;
      }
      tabRefs.current.forEach((el, j) => {
        if (!el) return;
        if (j === i) {
          el.classList.add('on');
        } else {
          el.classList.remove('on');
        }
      });
    };

    if (prefersReducedMotion) {
      renderFrame(0);
      return;
    }

    let isIntersecting = false;
    let rafId: number;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          isIntersecting = entry.isIntersecting;
          const video = videoRef.current;
          if (video) {
            video.muted = true;
            if (isIntersecting) video.play().catch(() => {});
            else video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    renderFrame(0);

    // The video drives the card, so the frame changes exactly when the person changes
    const tick = () => {
      if (isIntersecting && videoRef.current) renderFrame(videoRef.current.currentTime);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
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
        transitionDelay: '200ms'
      }}
    >
      <div
        className="h-full">
        <div className="why-card-inner w-full h-full flex flex-col justify-between">
          {/* Animation View - Platform-Specific Edits Aspect Reframe */}
          <div ref={vizRef} className="why-viz rf" aria-hidden="true">
            <div className="rf-stage">
              <div ref={frameRef} className="frame f-yt">
                <video
                  ref={videoRef}
                  className="footage"
                  src="/reframe-demo.mp4"
                  poster="/reframe-demo.jpg"
                  muted
                  loop
                  playsInline
                  preload="none"
                />
                <span ref={ratioRef} className="ratio">
                  16:9
                </span>
                <div className="ov ov-yt">
                  <div className="bar">
                    <i ref={barRef} />
                  </div>
                </div>
                <div className="ov ov-tt">
                  <div className="icons">
                    <svg ref={heartRef} viewBox="0 0 24 24"><path d="M12 21s-8.5-5.3-8.5-11.3A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8.5 2.7C20.5 15.7 12 21 12 21z" /></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 3C6.8 3 3 6.4 3 10.8c0 2.6 1.4 4.8 3.5 6.2L6 21l4.3-2.7c.6.1 1.1.1 1.7.1 5.2 0 9-3.3 9-7.6S17.2 3 12 3z" /></svg>
                    <svg viewBox="0 0 24 24"><path d="M13.5 4v4.4C6.8 9 3.6 13.4 3 19c2.4-3.6 5.6-5.3 10.5-5.3V18L21 11z" /></svg>
                  </div>
                </div>
                <div className="ov ov-ig">
                  <div className="dots">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            <div className="tabs">
              {TABS.map((tab, idx) => (
                <span
                  key={tab}
                  ref={el => (tabRefs.current[idx] = el)}
                  className={idx === 0 ? 'on' : ''}
                >
                  {tab}
                </span>
              ))}
            </div>
            <DemoCursor ref={cursorRef} />
          </div>

          <div>
            <h3 className="font-sf-pro text-2xl sm:text-3xl font-semibold text-slate-900 mb-3 tracking-tight">
              Platform-Specific Edits
            </h3>
            <p className="font-sf-pro text-[17px] sm:text-lg text-slate-600 leading-relaxed font-normal">
              Optimized for each platform's unique requirements. From TikTok hooks to YouTube retention curves.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
);
ReframeCard.displayName = 'ReframeCard';
