import React, { useState, useEffect, useRef } from 'react';
import { SkeletonImage } from '../components/Skeleton';
import { Volume2, ArrowRight, Download } from 'lucide-react';

// Same thin-line look as the other pages: white, no cards, no shadows, square corners
const LINE = 'border-slate-200';
const PAD = 'px-6 md:px-10 py-10 md:py-12';
const CELL = 'px-6 md:px-10 py-8 md:py-10';
const CELL_TITLE = 'text-lg font-medium text-slate-900';
const CELL_TEXT = 'mt-2 text-base leading-relaxed text-slate-600';

const VALUES = [
  { title: 'Simplicity', text: 'We remove complexity. From our logo to our onboarding systems and workflows, we design solutions that are simple, direct, and free of noise.' },
  { title: 'Reliability', text: 'Creative talent is nothing without dependability. We show up, hit deadlines, and execute consistently. Clients can trust us implicitly.' },
  { title: 'Creativity with Purpose', text: 'We edit with performance in mind. Visuals should command attention, engage deeply, and convert viewers, rather than just look good on a timeline.' },
  { title: 'Smooth Collaboration', text: 'We integrate smoothly. By building transparent pipelines, we keep feedback loops tight, clear, and positive.' },
];

const VOICE = [
  { title: 'Confident but Humble', text: 'We prove our value through execution and dependable results, not boastful pitches.' },
  { title: 'Direct & Action-Oriented', text: "We value our clients' time. We keep communications short, clear, and actionable." },
  { title: 'Supportive & Collaborative', text: 'We talk as creative partners, maintaining respect, positivity, and patience.' },
  { title: 'Systemized & Structured', text: 'Even in conversation, we show organization, keeping feedback clear and timelines explicit.' },
];

const SectionHead: React.FC<{ num: string; title: string; children?: React.ReactNode }> = ({ num, title, children }) => (
  <div className={PAD}>
    <p className="text-base tabular-nums text-[#FF8156]">{num}</p>
    <h2 className="mt-2 text-3xl sm:text-4xl tracking-tight">{title}</h2>
    {children && <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-slate-600">{children}</p>}
  </div>
);

const LineGrid: React.FC<{ items: { title: string; text: string }[] }> = ({ items }) => (
  <div className="grid sm:grid-cols-2">
    {items.map(({ title, text }, i) => (
      <div key={title} className={`${CELL} border-t ${LINE} ${i % 2 === 0 ? 'sm:border-r' : ''}`}>
        <h3 className={CELL_TITLE}>{title}</h3>
        <p className={CELL_TEXT}>{text}</p>
      </div>
    ))}
  </div>
);

const LogoCaption: React.FC<{ name: string; note: string; dark?: boolean }> = ({ name, note, dark }) => (
  <span className="flex items-center justify-between gap-3 px-4 sm:px-6 pb-5 text-left">
    <span>
      <span className={`block text-base font-medium ${dark ? 'text-white' : 'text-slate-900'}`}>{name}</span>
      <span className={`block text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{note}</span>
    </span>
    <Download className="w-5 h-5 shrink-0 text-slate-400 transition-colors group-hover:text-[#FF8156]" />
  </span>
);

const BrandBook: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('cover');

  // Smooth scroll and intersection observer to highlight active sidebar item
  useEffect(() => {
    const sections = document.querySelectorAll('.brand-section');
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleSpeak = () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    const AUDIO_URLS = [
      'https://res.cloudinary.com/dxd79mrse/video/upload/v1781437964/ElevenLabs_2026-06-14T11_51_23_Max_-_eLearning_Documentary_Friendly_pvc_sp100_s50_sb75_v3_rkfs7a.mp3',
      'https://res.cloudinary.com/dxd79mrse/video/upload/v1781437964/ElevenLabs_2026-06-14T11_51_07_Jessica_-_Playful_Bright_Warm_pre_sp104_s65_sb85_v3_pj8vxw.mp3'
    ];

    // Pick a random audio URL
    const randomIndex = Math.floor(Math.random() * AUDIO_URLS.length);
    const audioUrl = AUDIO_URLS[randomIndex];

    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.onplay = () => {
      setIsPlaying(true);
    };

    audio.onended = () => {
      setIsPlaying(false);
    };

    audio.onerror = () => {
      setIsPlaying(false);
      speakFallback();
    };

    audio.play().catch((err) => {
      console.error('Audio playback failed:', err);
      speakFallback();
    });
  };

  const speakFallback = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance('Idyll Productions');
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Pronunciation: EYE-dull Productions");
    }
  };

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadOrangeLogo = async () => {
    try {
      const WHITE_LOGO_URL = 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437519/Idyll_Productions_White_jenmwr.png';
      // Fetch the image as a blob to avoid CORS tainting issues
      const response = await fetch(WHITE_LOGO_URL);
      const blob = await response.blob();
      const bitmap = await createImageBitmap(blob);

      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d')!;

      // Fill orange, then clip to logo shape using destination-in
      ctx.fillStyle = '#FF8156';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(bitmap, 0, 0);

      // Export as PNG and trigger download
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const url = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'idyll-productions-orange.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 'image/png');
    } catch (err) {
      console.error('Orange logo download failed:', err);
    }
  };

  const sidebarItems = [
    { id: 'cover', label: 'Cover', num: '00' },
    { header: 'Part 1 - What We Are' },
    { id: 'intro', label: 'Pronunciation & Meaning', num: '01' },
    { id: 'story', label: 'Our Story', num: '02' },
    { id: 'values', label: 'Core Values', num: '03' },
    { header: 'Part 2 - How We Look' },
    { id: 'logo', label: 'Logo Design', num: '04' },
    { id: 'colors', label: 'Brand Colors', num: '05' },
    { id: 'typography', label: 'Typography', num: '06' },
    { id: 'voice', label: 'Brand Voice', num: '07' },
    { id: 'closing', label: 'Closing', num: '08' }
  ];

  const logos = [
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437519/Idyll_Productions_White_jenmwr.png',
      label: 'White Logo',
      filename: 'idyll-productions-white.png',
      bg: 'bg-[#111111]',
      dark: true,
      subLabel: 'On Dark Backgrounds'
    },
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437518/Idyll_Productions_Black_aburqi.png',
      label: 'Black Logo',
      filename: 'idyll-productions-black.png',
      bg: 'bg-white hover:bg-slate-50',
      subLabel: 'On Light Backgrounds'
    },
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437519/Idyll_Productions_Red_bxhyb6.png',
      label: 'Red Logo',
      filename: 'idyll-productions-red.png',
      bg: 'bg-white hover:bg-slate-50',
      subLabel: 'Red Variant'
    },
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437519/Idyll_Productions_Green_n67nwm.png',
      label: 'Green Logo',
      filename: 'idyll-productions-green.png',
      bg: 'bg-white hover:bg-slate-50',
      subLabel: 'Green Variant'
    },
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437519/Idyll_Productions_Cobalt_Blue_a1aqsy.png',
      label: 'Cobalt Blue Logo',
      filename: 'idyll-productions-cobalt.png',
      bg: 'bg-white hover:bg-slate-50',
      subLabel: 'Cobalt Variant'
    },
    {
      url: 'https://res.cloudinary.com/dxd79mrse/image/upload/v1781437518/Idyll_Productions_Blue_u7ytzj.png',
      label: 'Blue Logo',
      filename: 'idyll-productions-blue.png',
      bg: 'bg-white hover:bg-slate-50',
      subLabel: 'Blue Variant'
    }
  ];

  const brandColors = [
    { name: 'Idyll Orange', hex: '#FF8156', description: 'Our main colour. Highlights, accents and main buttons.' },
    { name: 'Ink', hex: '#0F172A', description: 'Headings and important text.' },
    { name: 'Black', hex: '#111111', description: 'Dark buttons and dark backgrounds.' },
    { name: 'White', hex: '#FFFFFF', description: 'The background of every page.' }
  ];

  return (
    <div className="brand-book min-h-screen bg-white text-slate-900 font-inter pt-24 md:pt-32">
      <div className={`border-t ${LINE}`}>
        <div className={`max-w-7xl mx-auto lg:grid lg:grid-cols-[272px_1fr] xl:border-x ${LINE}`}>

          {/* Section list. Phones skip it and simply scroll. */}
          <aside className={`hidden lg:block border-r ${LINE}`}>
            <nav aria-label="Brand Book sections" className="sticky top-28 py-8 max-h-[calc(100vh-7rem)] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
              {sidebarItems.map((item) => {
                if (item.header) {
                  return <p key={item.header} className="px-8 pt-7 pb-2 text-sm text-slate-400">{item.header}</p>;
                }
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollTo(item.id!)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full flex items-center gap-4 border-l-2 pl-[30px] pr-4 py-2 text-base text-left transition-colors ${
                      isActive ? 'border-[#FF8156] text-slate-900 font-medium' : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span className={`w-5 text-sm tabular-nums ${isActive ? 'text-[#FF8156]' : 'text-slate-400'}`}>{item.num}</span>
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="min-w-0">
            {/* 00 Cover */}
            <section id="cover" className={`brand-section scroll-mt-28 border-b ${LINE} ${PAD} !py-16 md:!py-24`}>
              <p className="text-base text-slate-500 mb-5">Brand Standards v1.0</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05]">
                Idyll<br />
                <span className="text-[#FF8156]">Productions</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                A premium, modern design framework & philosophical foundation representing clarity, reliability, and clean creative systems.
              </p>
              <button
                onClick={() => handleScrollTo('intro')}
                className="mt-9 h-12 px-6 bg-[#111111] text-white text-base font-medium hover:bg-[#FF8156] transition-colors inline-flex items-center gap-2"
              >
                Explore Brand Book
                <ArrowRight className="w-4 h-4" />
              </button>
            </section>

            {/* 01 Pronunciation */}
            <section id="intro" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="01" title="Pronunciation & Meaning" />
              <div className={`border-t ${LINE} ${PAD} flex items-center justify-between gap-6`}>
                <div>
                  <p className="text-base text-slate-500">How to say it</p>
                  <p className="mt-2 text-3xl sm:text-4xl tracking-tight text-[#FF8156]">Idyll Productions</p>
                  <p className="mt-3 text-base sm:text-lg text-slate-600">
                    Pronounced <span className="text-slate-900 font-medium">"EYE-dull Productions"</span>
                  </p>
                </div>
                <button
                  onClick={handleSpeak}
                  aria-label={isPlaying ? 'Stop' : 'Hear how to say Idyll Productions'}
                  className={`h-14 w-14 sm:h-16 sm:w-16 shrink-0 flex items-center justify-center text-white transition-colors ${
                    isPlaying ? 'bg-[#FF8156]' : 'bg-[#111111] hover:bg-[#FF8156]'
                  }`}
                >
                  {isPlaying ? (
                    <span className="flex items-center gap-1">
                      {[16, 24, 16].map((height, i) => (
                        <span key={i} className="w-1 bg-white animate-bounce" style={{ height, animationDelay: `${(i + 1) * 0.1}s` }} />
                      ))}
                    </span>
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                </button>
              </div>
              <div className={`border-t ${LINE} grid md:grid-cols-2`}>
                <div className={`${CELL} border-b md:border-b-0 md:border-r ${LINE}`}>
                  <h3 className={CELL_TITLE}>Ideal vs. Idyll</h3>
                  <p className={CELL_TEXT}>
                    Many people mistakenly read the name as "Ideal Productions." The correct term is <span className="text-slate-900 font-medium">Idyll</span>.
                  </p>
                </div>
                <div className={CELL}>
                  <h3 className={CELL_TITLE}>What it means</h3>
                  <p className={CELL_TEXT}>
                    An idyll is a peaceful, pleasant, and idealized scene or place. This captures our core philosophy: achieving elite-tier, high-impact creative results not through stress and chaotic hustle, but through a calm, highly organized, and dependable creative process.
                  </p>
                </div>
              </div>
            </section>

            {/* 02 Story */}
            <section id="story" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="02" title="Our Narrative & Story" />
              <div className={`border-t ${LINE} ${PAD} space-y-5 text-base sm:text-lg leading-relaxed text-slate-600`}>
                <p>
                  Idyll Productions was founded by <span className="text-slate-900 font-medium">Harsh</span>, who started his journey as a dedicated video editor. Working deep in the trenches on diverse projects, he repeatedly witnessed a core struggle: creators and businesses couldn't find editors who combined artistic talent with absolute execution reliability.
                </p>
                <p>
                  Deadlines were frequently missed, quality was inconsistent, and simple communication was shockingly rare. The creative industry was filled with friction.
                </p>
                <p>
                  Instead of creating another generic freelancing profile or standard video agency, Harsh decided to build a true production partner. He wanted a company backed by robust systems and a dedicated team, capable of delivering high-quality content consistently at scale, while keeping execution stress-free and communications completely transparent.
                </p>
              </div>
              <figure className={`border-t ${LINE} ${PAD}`}>
                <blockquote className="text-xl sm:text-2xl leading-snug tracking-tight text-slate-900">
                  "We believe that the best creative assets are born in environments built on dependability, systems, and mutual respect."
                </blockquote>
                <figcaption className="mt-5 text-base text-slate-500">
                  <span className="text-slate-900 font-medium">Harsh</span>, Founder & CEO, Idyll Productions
                </figcaption>
              </figure>
            </section>

            {/* 03 Values */}
            <section id="values" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="03" title="What We Stand For" />
              <LineGrid items={VALUES} />
            </section>

            {/* 04 Logo */}
            <section id="logo" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="04" title="Logo Design & Philosophy">
                The Idyll Productions logo is intentionally minimalist. It represents clarity, focus, and simplicity. By avoiding visual noise and complex geometry, it speaks to our core value: elite creative work doesn't need to shout to be noticed.
              </SectionHead>
              <p className={`border-t ${LINE} px-6 md:px-10 py-4 text-base text-slate-500 flex items-center gap-2`}>
                <Download className="w-4 h-4 text-[#FF8156]" />
                Click any logo to download it.
              </p>
              <button onClick={handleDownloadOrangeLogo} className={`group w-full border-t ${LINE} hover:bg-slate-50 transition-colors`}>
                <span
                  className="block h-64 sm:h-80 w-full"
                  style={{
                    backgroundColor: '#FF8156',
                    WebkitMask: `url('${logos[0].url}') center / contain no-repeat`,
                    mask: `url('${logos[0].url}') center / contain no-repeat`,
                  }}
                />
                <LogoCaption name="Orange Logo" note="Primary" />
              </button>
              <div className="grid grid-cols-2 lg:grid-cols-3">
                {logos.map((logo, i) => (
                  <button
                    key={logo.filename}
                    onClick={() => handleDownload(logo.url, logo.filename)}
                    className={`group border-t ${LINE} ${i % 2 === 0 ? 'border-r' : ''} ${i % 3 === 2 ? 'lg:border-r-0' : 'lg:border-r'} ${logo.bg} transition-colors`}
                  >
                    <SkeletonImage placeholderWidth={160} src={logo.url} alt={logo.label} className="h-36 sm:h-44 w-full object-contain" />
                    <LogoCaption name={logo.label} note={logo.subLabel} dark={logo.dark} />
                  </button>
                ))}
              </div>
            </section>

            {/* 05 Colors */}
            <section id="colors" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="05" title="Approved Colors">
                Our color system is built to balance intense creative energy with clean professionalism. It is presented visually to help teams understand pairings naturally.
              </SectionHead>
              <div className={`grid grid-cols-2 lg:grid-cols-4 border-t ${LINE}`}>
                {brandColors.map((color, i) => (
                  <div key={color.name} className={`${LINE} ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}>
                    <div className={`h-36 sm:h-48 border-b ${LINE}`} style={{ backgroundColor: color.hex }} />
                    <div className="p-6">
                      <h3 className={CELL_TITLE}>{color.name}</h3>
                      <p className="mt-1 text-base tabular-nums text-slate-900">{color.hex}</p>
                      <p className={CELL_TEXT}>{color.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 Typography */}
            <section id="typography" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="06" title="Typography">
                We use one font everywhere: Figtree. It is clean, friendly and easy to read at any size, and it is free for the whole team to install.
              </SectionHead>
              <div className={`border-t ${LINE} ${PAD}`}>
                <p className="text-5xl sm:text-7xl tracking-tight">Figtree</p>
                <p className="mt-6 text-xl sm:text-3xl leading-snug text-slate-600 break-words">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                  <br />
                  abcdefghijklmnopqrstuvwxyz
                  <br />
                  0123456789 $ & ? !
                </p>
                <a
                  href="https://fonts.google.com/specimen/Figtree"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-base font-medium text-slate-900 underline underline-offset-4 hover:text-[#FF8156]"
                >
                  <Download className="w-4 h-4" />
                  Get Figtree
                </a>
              </div>
              <div className={`border-t ${LINE} grid md:grid-cols-2`}>
                <div className={`${CELL} border-b md:border-b-0 md:border-r ${LINE}`}>
                  <p className="text-base text-slate-500">Headings</p>
                  <p className="mt-4 text-3xl sm:text-4xl leading-tight" style={{ letterSpacing: '-0.03em' }}>We edit quietly, so your story speaks loudly.</p>
                  <p className={CELL_TEXT}>Regular (400), letter spacing -3%. Never bold.</p>
                </div>
                <div className={CELL}>
                  <p className="text-base text-slate-500">Body text and buttons</p>
                  <p className="mt-4 text-lg leading-relaxed">
                    Good editing goes unnoticed. People just <span className="font-medium">keep watching</span>.
                  </p>
                  <p className={CELL_TEXT}>Regular (400) for text, Medium (500) for buttons and key words. Normal letter spacing.</p>
                </div>
              </div>
            </section>

            {/* 07 Voice */}
            <section id="voice" className={`brand-section scroll-mt-28 border-b ${LINE}`}>
              <SectionHead num="07" title="Brand Voice">
                At Idyll Productions, we communicate in a manner that is clear, direct, professional, and approachable. We avoid complex corporate terminology and unnecessary jargon, choosing instead to present ourselves honestly and directly.
              </SectionHead>
              <LineGrid items={VOICE} />
            </section>

            {/* 08 Closing */}
            <section id="closing" className="brand-section scroll-mt-28">
              <SectionHead num="08" title="Creating Idylls in Content Creation">
                Idyll Productions exists to make content creation simpler, more reliable, and more enjoyable for brands and creators. By combining creative direction, organized systems, and dependable execution, we help our partners consistently produce elite content without the friction.
              </SectionHead>
              <div className={`border-t ${LINE} px-6 md:px-10 py-5 flex flex-wrap justify-between gap-2 text-sm text-slate-500`}>
                <span>© 2027 Idyll Productions</span>
                <span>Made by Idyll Studio</span>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default BrandBook;
