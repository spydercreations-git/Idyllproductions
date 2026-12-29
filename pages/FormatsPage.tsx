import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Check, Link2, Play, Plus } from 'lucide-react';
import BottomSheet from '../components/BottomSheet';
import ClickVideo from '../components/ClickVideo';
import RequestFormat from '../components/RequestFormat';
import InstagramReel from '../components/InstagramReel';
import { SkeletonFill } from '../components/Skeleton';
import { isInstagram, posterFor, type Format } from '../shared/content.mjs';
import { DEFAULT_FORMATS } from '../constants/defaultContent';
import { useSiteContent } from '../hooks/useSiteContent';

const BUTTON = 'inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[4px] text-base font-medium whitespace-nowrap transition-colors';
const OUTLINE = `${BUTTON} border border-slate-300 text-slate-900 hover:border-slate-900`;
const DARK = `${BUTTON} bg-[#111111] text-white border border-[#111111]`;
const ORANGE = `${BUTTON} bg-[#FF8156] text-white hover:bg-[#e87245]`;

/** Copies a link and says so on the button for a moment */
const CopyLink: React.FC<{ path: string; label?: string; className?: string }> = ({ path, label = 'Copy link', className = OUTLINE }) => {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const link = window.location.origin + path;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      window.prompt('Copy this link', link);
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {done ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
      {done ? 'Copied' : label}
    </button>
  );
};

const Tags: React.FC<{ tags: string[] }> = ({ tags }) =>
  tags.length ? (
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="border border-slate-200 rounded-[4px] px-2 py-0.5 text-sm text-slate-600">{tag}</li>
      ))}
    </ul>
  ) : null;

const Credits: React.FC<{ format: Format; className: string }> = ({ format: { credit, creditUrl }, className }) =>
  credit ? (
    <p className={`text-base text-slate-500 break-words ${className}`}>
      Credits:{' '}
      {creditUrl ? (
        <a href={creditUrl} target="_blank" rel="noopener noreferrer" className="text-slate-900 underline underline-offset-4 hover:text-[#FF8156] transition-colors">{credit}</a>
      ) : (
        <span className="text-slate-900">{credit}</span>
      )}
    </p>
  ) : null;

const PickButton: React.FC<{ picked: boolean; onClick: () => void }> = ({ picked, onClick }) => (
  <button type="button" onClick={onClick} aria-pressed={picked} className={picked ? DARK : OUTLINE}>
    {picked ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
    {picked ? 'Picked' : 'Pick'}
  </button>
);

/** One picture and one title. Everything else is in the sheet that opens. */
const FormatTile: React.FC<{ format: Format; picked: boolean; onOpen: () => void }> = ({ format, picked, onOpen }) => {
  const cover = format.cover || posterFor(format.video);
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="group block w-full text-left">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[4px] bg-[#111111]">
        {cover ? (
          <img src={cover} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />
        ) : (
          <span className="absolute inset-x-0 top-0 p-4 text-base text-white/70 break-words">{format.credit || 'Video on Instagram'}</span>
        )}
        <span className="absolute left-3 bottom-3 md:left-4 md:bottom-4 w-10 h-10 md:w-12 md:h-12 rounded-[4px] bg-white text-black flex items-center justify-center group-hover:bg-[#FF8156] group-hover:text-white transition-colors">
          <Play className="w-5 h-5 fill-current" />
        </span>
        {picked && (
          <span className="absolute right-3 top-3 h-8 px-2.5 rounded-[4px] bg-white text-black text-sm font-medium inline-flex items-center gap-1.5"><Check className="w-4 h-4" />Picked</span>
        )}
      </span>
      <span className="block mt-3 text-lg md:text-xl leading-snug text-slate-900 group-hover:text-[#FF8156] transition-colors">{format.name}</span>
    </button>
  );
};

/** Video on the left, everything about it on the right */
const FormatDetails: React.FC<{ format: Format; category?: string; picked: boolean; toggle: () => void }> = ({ format, category, picked, toggle }) => {
  const [playing, setPlaying] = useState(true); // the visitor just clicked the video
  const wide = format.shape === '16:9';
  return (
    <div className={`h-full overflow-y-auto overscroll-contain md:overflow-hidden md:grid ${wide ? 'md:grid-cols-[1.5fr_1fr]' : 'md:grid-cols-2 lg:grid-cols-[1fr_1.2fr]'}`}>
      <div className="md:h-full md:overflow-y-auto overscroll-contain bg-slate-50 md:border-r border-slate-200 p-4 pt-20 md:p-6 flex">
        {isInstagram(format.video) ? (
          <div className="w-full max-w-[380px] m-auto"><InstagramReel url={format.video} name={format.name} /></div>
        ) : (
          <div className={`relative m-auto overflow-hidden rounded-[4px] bg-black ${wide ? 'w-full aspect-video' : 'h-[60dvh] md:h-full aspect-[9/16] max-w-full'}`}>
            <ClickVideo src={format.video} poster={format.cover || posterFor(format.video)} label={`Play ${format.name}`} playing={playing} onPlay={() => setPlaying(true)} onEnd={() => setPlaying(false)} />
          </div>
        )}
      </div>
      <div className="md:h-full md:overflow-y-auto overscroll-contain px-4 py-8 md:p-10 md:pr-24">
        {category && <p className="text-base text-[#C2471A]">{category}</p>}
        <h2 className="mt-2 text-3xl lg:text-4xl tracking-tight">{format.name}</h2>
        <Tags tags={format.tags} />
        {format.description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 whitespace-pre-line">{format.description}</p>}
        <Credits format={format} className="mt-4" />
        <div className="mt-8 flex flex-wrap gap-2">
          <PickButton picked={picked} onClick={toggle} />
          <CopyLink path={`/formats/${format.id}`} />
        </div>
      </div>
    </div>
  );
};

const TAKEDOWN_EMAIL = 'legal@idyllproductions.com';

const InProgress = () => (
  <p className="inline-block border border-slate-200 rounded-[4px] px-3 py-1.5 text-base text-[#C2471A]">
    This page is under development
  </p>
);

/** Shown on the list and on every single format, since those links are shared on their own */
const CreditNotice = () => (
  <aside className="mt-20 border-t border-slate-200 pt-10 md:pt-14 grid gap-5 md:grid-cols-[1fr_2fr] md:gap-10">
    <h2 className="text-3xl md:text-4xl !font-bold tracking-tight leading-tight text-slate-900">Are you the owner or creator?</h2>
    <div className="space-y-4 text-lg md:text-xl leading-relaxed text-slate-700">
      <p>
        Some videos on this page were not edited by Idyll Productions. We show them only as a reference for a style, and they belong to the people who made them.
      </p>
      <p>
        If you own or created one of these videos, <strong className="font-semibold text-slate-900">we fully respect your work.</strong> If you do not want your clip used here as a reference, just email us at{' '}
        <a href={`mailto:${TAKEDOWN_EMAIL}?subject=Video%20takedown%20request`} className="font-semibold text-slate-900 underline underline-offset-4 break-words hover:text-[#FF8156] transition-colors">
          {TAKEDOWN_EMAIL}
        </a>{' '}
        with a link to the video, and we will take it down.
      </p>
    </div>
  </aside>
);

const STORE = 'idyll-format-picks';

const FormatsPage: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { content, ready } = useSiteContent();
  const { categories, items } = content.formats ?? DEFAULT_FORMATS;
  const formats = items.filter((item) => item.show);

  const [category, setCategory] = useState('');
  const [request, setRequest] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);

  // Picks survive opening another page. Some browsers block this storage, then they simply last until the tab closes.
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORE) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((item) => typeof item === 'string'));
    } catch { /* no storage */ }
  }, []);
  const toggle = (format: string) =>
    setSaved((before) => {
      const next = before.includes(format) ? before.filter((item) => item !== format) : [...before, format];
      try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* no storage */ }
      return next;
    });
  // Leaves out picks that were deleted in the meantime
  const picks = useMemo(() => formats.filter((item) => saved.includes(item.id)), [formats, saved]);

  const search = new URLSearchParams(location.search);
  const pickList = search.get('pick') ?? '';
  useEffect(() => { window.scrollTo(0, 0); }, [pickList]);

  // The open format is part of the address (/formats/its-id when shared, ?view=its-id when clicked), so "back" closes it
  const openId = id ?? search.get('view');
  const opened = ready ? formats.find((item) => item.id === openId) : undefined;
  const openFormat = (format: string) => {
    search.set('view', format);
    navigate({ pathname: '/formats', search: `?${search}` }, { state: { opened: true } });
  };
  const closeFormat = () => {
    if ((location.state as { opened?: boolean } | null)?.opened) return navigate(-1);
    search.delete('view');
    navigate({ pathname: '/formats', search: String(search) }, { replace: true });
  };

  // The bar with the picks takes the place of the floating "Book a call" button
  const hasPicks = ready && picks.length > 0;
  useEffect(() => {
    document.body.classList.toggle('hide-cal-button', hasPicks || Boolean(opened));
    return () => document.body.classList.remove('hide-cal-button');
  }, [hasPicks, opened]);

  const shared = pickList.split(',').filter(Boolean);
  const sharedFormats = ready && !id ? formats.filter((item) => shared.includes(item.id)) : [];
  const isShared = sharedFormats.length > 0;
  const used = categories.filter((item) => formats.some((format) => format.category === item.id));
  const visible = isShared ? sharedFormats : formats.filter((item) => !category || item.category === category);

  const send = () => {
    const list = picks.map((item) => `- ${item.name}: ${window.location.origin}/formats/${item.id}`).join('\n');
    navigate('/contact', { state: { message: `Hi Idyll, these are the formats we like:\n${list}\n\n` } });
  };

  return (
    <div className="bg-white text-slate-900 font-inter pt-28 md:pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {!ready ? (
          <>
            <div className="text-center"><InProgress /></div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl tracking-tight text-center">Pick your format</h1>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-5" aria-hidden="true">
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="relative aspect-[4/5] rounded-[4px] overflow-hidden"><SkeletonFill /></div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="text-center max-w-2xl mx-auto">
              <InProgress />
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl tracking-tight">{isShared ? 'Picked formats' : 'Pick your format'}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                {!formats.length
                  ? 'We are adding new video formats here. Until then, have a look at our work or tell us what you need.'
                  : id && !opened
                  ? 'That format is not here anymore. These are the ones we have now.'
                  : isShared
                    ? 'These are the formats from the link you opened.'
                    : 'Watch the styles, pick the ones you like and send them to us. Some of these videos are examples and were not edited by us.'}
              </p>
              <button type="button" onClick={() => setRequest((n) => n + 1)} className={`${formats.length ? ORANGE : OUTLINE} mt-7`}>
                <Plus className="w-4 h-4" />
                Request a new format
              </button>
            </div>

            {isShared ? (
              <p className="mt-10 text-center">
                <Link to="/formats" className="text-base font-medium underline underline-offset-4 hover:text-[#FF8156]">See all formats</Link>
              </p>
            ) : (
              used.length > 1 && (
                <div className="mt-10 flex flex-wrap justify-center gap-2">
                  {[{ id: '', name: 'All' }, ...used].map((item) => (
                    <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className={category === item.id ? DARK : OUTLINE}>
                      {item.name}
                    </button>
                  ))}
                </div>
              )
            )}

            <div className={`mt-12 md:mt-16 ${visible.length < 4 ? 'flex flex-wrap justify-center [&>*]:w-[calc(50%-8px)] md:[&>*]:w-[calc(25%-15px)]' : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4'} gap-x-4 md:gap-x-5 gap-y-10`}>
              {visible.map((format) => <FormatTile key={format.id} format={format} picked={saved.includes(format.id)} onOpen={() => openFormat(format.id)} />)}
            </div>
            {!formats.length && (
              <div className="flex flex-wrap justify-center gap-2">
                <Link to="/work" className={ORANGE}>See our work</Link>
                <Link to="/contact" className={OUTLINE}>Contact us</Link>
              </div>
            )}
          </>
        )}
        {ready && <RequestFormat open={request} />}
        {ready && formats.length > 0 && <CreditNotice />}
      </div>

      {opened && (
        <BottomSheet key={opened.id} label={opened.name} onClose={closeFormat}>
          <FormatDetails format={opened} category={categories.find((item) => item.id === opened.category)?.name} picked={saved.includes(opened.id)} toggle={() => toggle(opened.id)} />
        </BottomSheet>
      )}

      {hasPicks && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="text-base font-medium" aria-live="polite">{picks.length === 1 ? '1 format picked' : `${picks.length} formats picked`}</p>
            <div className="flex gap-2">
              <CopyLink path={`/formats?pick=${picks.map((item) => item.id).join(',')}`} label="Copy my list" />
              <button type="button" onClick={send} className={ORANGE}>Send to Idyll</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormatsPage;
