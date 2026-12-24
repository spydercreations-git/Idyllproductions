import React, { useEffect, useState } from 'react';
import ClientVideos, { useClientVideos } from './ClientVideos';
import type { Quote } from '../shared/content.mjs';
import { DEFAULT_QUOTES } from '../constants/defaultContent';
import { useSiteContent } from '../hooks/useSiteContent';

const HOLD_MS = 9000; // long enough to read four quotes

// The name beside it is already a link, so the logo one is skipped by keyboards and screen readers
const Logo: React.FC<{ url?: string; children: React.ReactNode }> = ({ url, children }) =>
  url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">
      {children}
    </a>
  ) : (
    <span className="shrink-0">{children}</span>
  );

const Card: React.FC<{ q: Quote }> = ({ q }) => (
  <>
    <blockquote className="font-sf-pro text-xl md:text-2xl !leading-[1.4] tracking-tight text-slate-900">“{q.text}”</blockquote>
    <figcaption className="flex items-center justify-between gap-6 font-inter min-h-[52px]">
      <div className="flex items-center gap-4">
        {q.photo && (
          // Tinted behind, so a photo cut out on white still shows as a full circle
          <span className="w-16 h-16 rounded-full overflow-hidden bg-slate-200 shrink-0">
            <img src={q.photo} alt="" width={64} height={64} loading="lazy" className="w-full h-full object-cover mix-blend-multiply" />
          </span>
        )}
        <div>
          {q.url ? (
            <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-slate-900 hover:text-[#FF8156] transition-colors duration-200">
              {q.name}
            </a>
          ) : (
            <div className="text-lg font-medium text-slate-900">{q.name}</div>
          )}
          {q.role && <div className="text-base text-slate-500">{q.role}</div>}
        </div>
      </div>
      {q.logo && !q.logoInSquare && (
        <Logo url={q.url}>
          <img src={q.logo} alt="" loading="lazy" className="h-7 w-auto max-w-[160px] object-contain" />
        </Logo>
      )}
      {q.logo && q.logoInSquare && (
        // Show only the middle of the square
        <span className="relative block w-[146px] h-10 overflow-hidden shrink-0">
          <img
            src={q.logo}
            alt=""
            loading="lazy"
            className="absolute left-1/2 top-1/2 w-[170px] h-[170px] max-w-none -translate-x-1/2 -translate-y-1/2 grayscale"
          />
        </span>
      )}
      {q.links.length > 0 && (
        <span className="flex gap-5 shrink-0">
          {q.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-medium text-slate-600 hover:text-[#FF8156] py-2 transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </span>
      )}
    </figcaption>
  </>
);

/** Four fixed places (two on phones). When there are more quotes than places, the next set slides up into them. */
const ClientQuotes: React.FC = () => {
  const { content } = useSiteContent();
  // Before anything is saved in the admin panel, localhost also shows the quotes that still wait for a yes
  const quotes = content.quotes ? content.quotes : DEFAULT_QUOTES.filter((q) => q.show || (import.meta as any).env.DEV);
  const [places, setPlaces] = useState(4);
  const [round, setRound] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)');
    const update = () => setPlaces(phone.matches ? 2 : 4);
    update();
    phone.addEventListener('change', update);
    return () => phone.removeEventListener('change', update);
  }, []);

  const slots = Math.min(places, quotes.length);
  const rotates = quotes.length > slots;

  useEffect(() => {
    if (!rotates || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setRound((n) => n + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, [rotates, paused]);

  const at = (n: number, slot: number) => (n * slots + slot) % quotes.length;
  const hasVideos = useClientVideos().length > 0;
  if (!quotes.length && !hasVideos) return null;

  return (
    <section className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-sf-pro text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-center text-slate-900 mb-12 md:mb-16">
          What our clients say
        </h2>
        <ClientVideos />
        {quotes.length > 0 && (
        <div
          // Stays still while someone is reading. The 1px gaps show the grey behind them, which draws the lines.
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className={`border-y border-slate-200 bg-slate-200 grid gap-px ${slots > 1 ? 'md:grid-cols-2' : ''}`}
        >
          {Array.from({ length: slots }, (_, slot) => {
            const now = at(round, slot);
            const before = round > 0 ? at(round - 1, slot) : -1;
            return (
              // Every quote sits in every place, so the height never jumps when they change
              <div
                key={slot}
                className={`bg-white grid overflow-hidden ${slots > 1 ? (slot % 2 ? 'md:pl-12' : 'md:pr-12') : ''} ${
                  slots > 1 && slots % 2 && slot === slots - 1 ? 'md:col-span-2' : ''
                }`}
              >
                {quotes.map((q, i) => {
                  const state = i === now ? (round > 0 ? 'quote-in' : '') : i === before ? 'quote-out' : 'invisible';
                  return (
                    <figure
                      key={q.id}
                      aria-hidden={i !== now}
                      className={`[grid-area:1/1] flex flex-col justify-between gap-10 py-10 md:py-12 ${state}`}
                      style={{ animationDelay: `${slot * 80 + (state === 'quote-in' ? 340 : 0)}ms` }}
                    >
                      <Card q={q} />
                    </figure>
                  );
                })}
              </div>
            );
          })}
        </div>
        )}
      </div>
      <style>{`
        @keyframes quoteIn { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        @keyframes quoteOut { from { opacity: 1; transform: none; visibility: visible; } to { opacity: 0; transform: translateY(-28px); visibility: hidden; } }
        .quote-in { animation: quoteIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .quote-out { animation: quoteOut 0.35s cubic-bezier(0.4, 0, 1, 1) both; pointer-events: none; }
      `}</style>
    </section>
  );
};

export default ClientQuotes;
