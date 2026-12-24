import React, { useRef } from 'react';

/** Text link that opens a short note on what "featured on" means. */
const FeaturedOnInfo: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.focus(); // start on the dialog itself, not on the first link
    document.documentElement.style.overflow = 'hidden';
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="font-inter text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-[#FF8156] hover:decoration-[#FF8156] py-2 transition-colors duration-200"
      >
        What does this mean?
      </button>

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-labelledby="featured-on-title"
        data-lenis-prevent
        onClose={() => { document.documentElement.style.overflow = ''; }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="m-auto p-0 w-[calc(100%-2rem)] max-w-4xl rounded-[8px] border border-slate-200 bg-white text-left outline-none backdrop:bg-slate-900/50"
      >
        <div className="p-6 sm:p-8 font-inter">
          <h3 id="featured-on-title" className="font-sf-pro text-2xl font-semibold tracking-tight text-slate-900 mb-6">
            What &ldquo;featured on&rdquo; means
          </h3>
          <div className="line-columns grid grid-cols-1 md:grid-cols-3 text-base leading-relaxed text-slate-600">
            <p>Our editing has been used in videos for these brands. That doesn&apos;t always mean the company hired us directly.</p>
            <p>Often a creator, manager or agency brings us in to edit a brand&apos;s videos. Then our client is that person or agency, not the brand.</p>
            <p>We keep those clients&apos; names private, so we show the brand the work was made for instead.</p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <p className="text-base leading-relaxed text-slate-600">
              Is this your brand, and you&apos;d rather not be shown here? Email{' '}
              <a href="mailto:legal@idyllproductions.com?subject=Logo%20on%20your%20website" className="font-medium text-slate-900 underline decoration-[#FF8156] underline-offset-4">
                legal@idyllproductions.com
              </a>{' '}
              and we&apos;ll take it down.
            </p>
            <button
              type="button"
              onClick={close}
              className="shrink-0 h-11 px-6 rounded-[8px] bg-[#111111] hover:bg-[#2a2a2a] text-white text-base font-medium transition-colors duration-200"
            >
              Got it
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default FeaturedOnInfo;
