import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A window in the middle of the screen. Closes with the cross, Esc or a click outside it. */
const Popup: React.FC<{ label: string; onClose: () => void; children: React.ReactNode }> = ({ label, onClose, children }) => {
  const [up, setUp] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  const leaving = useRef(false);
  const done = useRef(onClose);
  done.current = onClose;

  const leave = () => {
    if (leaving.current) return;
    leaving.current = true;
    setUp(false);
    setTimeout(() => done.current(), calm() ? 0 : 280);
  };

  useEffect(() => {
    // The page behind can't be used or scrolled while this is open
    const page = document.getElementById('root');
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    page?.setAttribute('inert', '');
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && leave();
    window.addEventListener('keydown', onKey);
    close.current?.focus({ preventScroll: true });
    const timer = setTimeout(() => setUp(true), 20);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = overflow;
      page?.removeAttribute('inert');
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div data-lenis-prevent className="fixed inset-0 z-[70] font-inter flex items-center justify-center p-3 md:p-8">
      <div onClick={leave} className={`absolute inset-0 bg-black/60 transition-opacity duration-300 motion-reduce:transition-none ${up ? 'opacity-100' : 'opacity-0'}`} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`relative w-full max-w-[1200px] h-[86dvh] md:h-[76dvh] overflow-hidden rounded-[4px] bg-white text-slate-900 border border-slate-200 transition duration-300 ease-out motion-reduce:transition-none ${up ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      >
        <button
          ref={close}
          type="button"
          onClick={leave}
          aria-label="Close"
          className="absolute right-4 top-4 md:right-5 md:top-5 z-10 w-11 h-11 rounded-[4px] border border-slate-300 bg-white inline-flex items-center justify-center hover:border-slate-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Popup;
