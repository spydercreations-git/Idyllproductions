import React, { useEffect, useRef, useState } from 'react';
import FeaturedOnInfo from './FeaturedOnInfo';

const CLOUD = 'https://res.cloudinary.com/dxd79mrse/image/upload';

interface BrandLogo {
  name: string;
  src: string;
  /** Official site. Left out when we aren't sure which one it is. */
  url?: string;
  /** Files without `height` are square with empty space around the logo; this is their drawn width in px */
  size?: number;
  /** Tightly cropped vector files are sized by height instead */
  height?: number;
  /** Shown beside the file when the file is only an icon */
  word?: string;
  /** Brand colour on hover, for one-colour files. `tintTo` limits it to the first part (0-100) of the width. */
  tint?: string;
  tintTo?: number;
}

const LOGOS: BrandLogo[] = [
  { name: 'Snapchat', src: '/snapchat.svg', height: 38, word: 'Snapchat', url: 'https://www.snapchat.com' },
  { name: 'Pizza Hut', src: '/pizzahut-1999.svg', height: 58, url: 'https://www.pizzahut.com' },
  { name: 'Launchpoint', src: '/launchpoint-logo.png', size: 160, url: 'https://www.launchpointhq.com' },
  { name: 'Picsart', src: '/picsart.svg', height: 27, url: 'https://picsart.com' },
  { name: 'Cal AI', src: `${CLOUD}/v1779317980/9_sogiaz.png`, url: 'https://www.calai.app' },
  { name: 'evo', src: `${CLOUD}/v1779317981/8_ckndqw.png`, size: 140, url: 'https://www.evomarketing.co' },
  { name: 'Surfer', src: `${CLOUD}/v1779317980/1_iwfdhc.png`, size: 170, url: 'https://surfer.ai', tint: '#FF5B49', tintTo: 29 },
  { name: 'dupe', src: `${CLOUD}/v1779317980/2_vws6tz.png`, size: 130, url: 'https://dupe.com' },
  { name: 'Ladder', src: `${CLOUD}/v1779317980/3_yfsgon.png`, size: 145, url: 'https://www.joinladder.com' },
  { name: 'Anything', src: `${CLOUD}/v1779317981/10_bxfwdr.png`, size: 170, url: 'https://www.anything.com' },
  { name: 'Billix', src: `${CLOUD}/v1779317981/11_tfpwmc.png`, size: 145 },
  { name: 'Jetback', src: `${CLOUD}/v1779317980/4_viqguw.png`, size: 145, url: 'https://getjetback.com', tint: '#155DFC' },
];

const HOLD_MS = 3600;

const logoAt = (round: number, slot: number, slots: number) => LOGOS[(round * slots + slot) % LOGOS.length];

const Mark: React.FC<{ logo: BrandLogo }> = ({ logo }) => {
  const box = logo.height ? { height: logo.height } : { width: logo.size ?? 155, height: logo.size ?? 155 };
  const cut = logo.tintTo ?? 100;
  return (
    // Never catches the mouse itself: the square files reach far outside their place
    <span className="logo-mark relative flex items-center gap-2 shrink-0 pointer-events-none scale-[0.76] sm:scale-100">
      <img src={logo.src} alt="" className="max-w-none w-auto" style={box} />
      {logo.word && <span className="font-inter text-[21px] font-semibold tracking-tight text-black">{logo.word}</span>}
      {logo.tint && (
        <span
          className="logo-tint absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${logo.tint} ${cut}%, #000 ${cut}%)`,
            WebkitMask: `url(${logo.src}) center / 100% 100% no-repeat`,
            mask: `url(${logo.src}) center / 100% 100% no-repeat`,
          }}
        />
      )}
    </span>
  );
};

const Logo: React.FC<{ logo: BrandLogo; motion: string; delay: number; leaving?: boolean }> = ({ logo, motion, delay, leaving }) => {
  const inner = 'logo-link absolute inset-0 flex items-center justify-center rounded-[6px]';
  return (
    <div
      className={`absolute inset-0 ${motion} ${leaving ? 'pointer-events-none' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      aria-hidden={leaving || undefined}
    >
      {logo.url ? (
        <a href={logo.url} target="_blank" rel="noopener noreferrer" aria-label={logo.name} tabIndex={leaving ? -1 : undefined} className={inner}>
          <Mark logo={logo} />
        </a>
      ) : (
        <span role="img" aria-label={logo.name} className={inner}>
          <Mark logo={logo} />
        </span>
      )}
    </div>
  );
};

/** Five fixed positions (three on phones). Each logo fades up and out, then the next one rises into its place. */
const LogoSwap: React.FC = () => {
  const [round, setRound] = useState(0);
  const [slots, setSlots] = useState(5); // 3 on phones, so every logo still gets a turn
  const paused = useRef(false); // stays still while someone is pointing at a logo

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)');
    const update = () => setSlots(phone.matches ? 3 : 5);
    update();
    phone.addEventListener('change', update);
    return () => phone.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;

    // Start only once every logo is ready, so none slides in blank
    Promise.all(
      LOGOS.map(
        ({ src }) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          })
      )
    ).then(() => {
      if (!cancelled) timer = setInterval(() => { if (!paused.current) setRound((r) => r + 1); }, HOLD_MS);
    });

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-14 sm:mt-16 md:mt-20">
      <div className="relative z-10 flex flex-col items-center mb-6">
        <p className="font-inter text-base sm:text-lg font-medium text-slate-900">Our work is featured on</p>
        <FeaturedOnInfo />
      </div>
      <div
        className="grid grid-cols-3 md:grid-cols-5"
        onMouseEnter={() => { paused.current = true; }}
        onMouseLeave={() => { paused.current = false; }}
        onFocus={() => { paused.current = true; }}
        onBlur={() => { paused.current = false; }}
      >
        {Array.from({ length: slots }, (_, slot) => (
          <div key={slot} className={`relative h-16 ${slot > 2 ? 'hidden md:block' : ''}`}>
            {round > 0 && (
              <Logo key={`out-${round}`} logo={logoAt(round - 1, slot, slots)} motion="logo-swap-out" delay={slot * 60} leaving />
            )}
            <Logo key={`in-${round}`} logo={logoAt(round, slot, slots)} motion={round > 0 ? 'logo-swap-in' : ''} delay={slot * 60 + 340} />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes logoSwapIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes logoSwapOut { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(-18px); } }
        .logo-swap-out { animation: logoSwapOut 0.35s cubic-bezier(0.4, 0, 1, 1) both; }
        .logo-mark { filter: grayscale(1); opacity: 0.7; transition: filter 0.3s ease, opacity 0.3s ease; }
        .logo-tint { opacity: 0; transition: opacity 0.3s ease; }
        .logo-link:hover .logo-mark, .logo-link:focus-visible .logo-mark { filter: none; opacity: 1; }
        .logo-link:hover .logo-tint, .logo-link:focus-visible .logo-tint { opacity: 1; }
        .logo-link:focus-visible { outline: 2px solid #FF8156; outline-offset: 2px; }
        .logo-swap-in { animation: logoSwapIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>
    </div>
  );
};

export default LogoSwap;
