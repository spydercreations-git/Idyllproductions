import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import { EMPTY_CONTENT, WORK_CATEGORIES, slugify, toFormatVideo, toVideoUrl, type Format, type Formats, type Quote, type SiteContent, type VideoTestimonial, type WorkVideo } from '../shared/content.mjs';
import { DEFAULT_FORMATS, DEFAULT_QUOTES } from '../constants/defaultContent';
import { HERO_VIDEO, UGC_VIDEOS, getVideosForCategory } from '../constants/videoConfig';
import { BUTTON, DARK, Dropdown, ImageField, ORANGE, OUTLINE, RowTools, Switch, TagField, TextField, VideoField, moveItem } from '../components/admin/fields';

const LINE = 'border-slate-200';
const newId = () => `new-${Math.random().toString(36).slice(2, 10)}`;
const SHAPES = [{ value: '9:16', label: 'Tall (9:16)' }, { value: '16:9', label: 'Wide (16:9)' }];
const isLocal = () => ['localhost', '127.0.0.1'].includes(window.location.hostname);

type Edit = (change: Partial<SiteContent>) => void;
interface SectionProps { content: SiteContent; edit: Edit }

const Title: React.FC<{ title: string; children: React.ReactNode; action?: React.ReactNode }> = ({ title, children, action }) => (
  <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
    <div>
      <h2 className="text-3xl md:text-4xl tracking-tight">{title}</h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">{children}</p>
    </div>
    {action}
  </div>
);

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => <li className={`border-t ${LINE} py-8`}>{children}</li>;

/** Goes back to what is built into the site */
const UseOriginal: React.FC<{ changed: boolean; onClick: () => void }> = ({ changed, onClick }) =>
  changed ? <button type="button" onClick={onClick} className={OUTLINE}>Use the original</button> : <p className="h-11 flex items-center text-base text-slate-500">Showing the original</p>;

const replace = <T,>(items: T[], index: number, change: Partial<NoInfer<T>>): T[] => items.map((item, i) => (i === index ? { ...item, ...change } : item));

const Intro: React.FC<SectionProps> = ({ content, edit }) => (
  <>
    <Title title="Intro video" action={<UseOriginal changed={content.hero !== null} onClick={() => edit({ hero: null })} />}>
      The big video at the top of the homepage. It plays without sound, over and over.
    </Title>
    <div className={`border-t ${LINE} py-8`}>
      <VideoField value={content.hero ?? HERO_VIDEO} shape="16:9" onChange={(video) => edit({ hero: video })} />
    </div>
  </>
);

const Work: React.FC<SectionProps> = ({ content, edit }) => {
  const [name, setName] = useState(WORK_CATEGORIES[0]);
  const originals: WorkVideo[] = name === 'UGC' ? UGC_VIDEOS : getVideosForCategory(name).map((video) => ({ video, views: '', likes: '' }));
  const items = content.work[name] ?? originals;
  const set = (next: WorkVideo[]) => edit({ work: { ...content.work, [name]: next } });
  const shape = name === 'UGC' || name === 'Short-Form Content' ? '9:16' : '16:9';
  const reset = () => {
    const { [name]: _gone, ...rest } = content.work;
    edit({ work: rest });
  };
  return (
    <>
      <Title title="Work videos" action={<UseOriginal changed={name in content.work} onClick={reset} />}>
        The videos under “Specialized editing for every platform”. {name === 'UGC' && 'The first UGC videos also show in “Best Editors Team” and on the UGC editing page.'}
      </Title>
      <div className="flex flex-wrap gap-2 pb-8">
        {WORK_CATEGORIES.map((category) => (
          <button key={category} type="button" aria-pressed={category === name} onClick={() => setName(category)} className={category === name ? DARK : OUTLINE}>
            {category}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => set([{ video: '', views: '', likes: '' }, ...items])} className={`${OUTLINE} mb-8`}><Plus className="w-4 h-4" />Add a video</button>
      <ul key={name}>
        {items.map((item, i) => (
          <Row key={i}>
            <div className="flex flex-col lg:flex-row gap-6 lg:items-start">
              <div className="flex-1 min-w-0"><VideoField value={item.video} shape={shape} onChange={(video) => set(replace(items, i, { video }))} /></div>
              {name === 'UGC' && (
                <div className="grid grid-cols-2 gap-3 lg:w-56">
                  <TextField label="Views" max={12} placeholder="1.9M" value={item.views} onChange={(views) => set(replace(items, i, { views }))} />
                  <TextField label="Likes" max={12} placeholder="142K" value={item.likes} onChange={(likes) => set(replace(items, i, { likes }))} />
                </div>
              )}
              <div className="lg:pt-[30px]"><RowTools name={`video ${i + 1}`} index={i} count={items.length} move={(by) => set(moveItem(items, i, by))} remove={() => set(items.filter((_, n) => n !== i))} /></div>
            </div>
          </Row>
        ))}
      </ul>
      {!items.length && <p className={`border-t ${LINE} py-8 text-base text-slate-600`}>No videos. This category is hidden on the website until you add one.</p>}
    </>
  );
};

const AGREED = 'Show on the website (this client said yes)';

const ClientVideosEditor: React.FC<SectionProps> = ({ content, edit }) => {
  const items = content.videos ?? [];
  const set = (videos: VideoTestimonial[]) => edit({ videos });
  const add = () => set([{ id: newId(), video: '', shape: '9:16', name: '', role: '', company: '', logo: '', url: '', quote: '', show: false }, ...items]);
  return (
    <>
      <Title title="Client videos" action={<button type="button" onClick={add} className={OUTLINE}><Plus className="w-4 h-4" />Add a video</button>}>
        Video testimonials, shown first under “What our clients say”. Tall and wide videos can be mixed.
      </Title>
      <ul>
        {items.map((item, i) => {
          const change = (values: Partial<VideoTestimonial>) => set(replace(items, i, values));
          return (
            <Row key={item.id}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <Switch label={AGREED} checked={item.show} onChange={(show) => change({ show })} />
                <RowTools name={item.name || 'this video'} index={i} count={items.length} move={(by) => set(moveItem(items, i, by))} remove={() => set(items.filter((_, n) => n !== i))} />
              </div>
              <VideoField value={item.video} shape={item.shape} onChange={(video) => change({ video })} onShape={(shape) => change({ shape })} />
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField label="Who is talking" max={80} value={item.name} onChange={(name) => change({ name })} />
                <TextField label="Their job" max={80} placeholder="Head of Marketing" value={item.role} onChange={(role) => change({ role })} />
                <TextField label="Company" max={80} value={item.company} onChange={(company) => change({ company })} />
                <TextField label="Company website" placeholder="https://" value={item.url} onChange={(url) => change({ url })} />
                <ImageField label="Company logo" value={item.logo} onChange={(logo) => change({ logo })} />
                <Dropdown label="Video shape" value={item.shape} options={SHAPES} onChange={(shape) => change({ shape: shape as VideoTestimonial['shape'] })} />
              </div>
              <div className="mt-4"><TextField label="One line they say in the video" max={300} value={item.quote} onChange={(quote) => change({ quote })} /></div>
            </Row>
          );
        })}
      </ul>
      {!items.length && <p className={`border-t ${LINE} py-8 text-base text-slate-600`}>No client videos yet, so visitors don’t see this row.</p>}
    </>
  );
};

const Quotes: React.FC<SectionProps> = ({ content, edit }) => {
  const items = content.quotes ?? DEFAULT_QUOTES;
  const set = (quotes: Quote[]) => edit({ quotes });
  const add = () => set([{ id: newId(), text: '', name: '', role: '', url: '', photo: '', logo: '', logoInSquare: false, links: [], show: false }, ...items]);
  return (
    <>
      <Title
        title="Client quotes"
        action={
          <div className="flex flex-wrap gap-2">
            <UseOriginal changed={content.quotes !== null} onClick={() => edit({ quotes: null })} />
            <button type="button" onClick={add} className={OUTLINE}><Plus className="w-4 h-4" />Add a quote</button>
          </div>
        }
      >
        The written testimonials. Four show at a time and the rest slide in after them.
      </Title>
      <ul>
        {items.map((item, i) => {
          const change = (values: Partial<Quote>) => set(replace(items, i, values));
          const link = (n: number, values: Partial<Quote['links'][number]>) => {
            const links = [0, 1].map((k) => item.links[k] ?? { label: '', href: '' });
            links[n] = { ...links[n], ...values };
            change({ links: links.filter((l) => l.label || l.href) });
          };
          return (
            <Row key={item.id}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <Switch label={AGREED} checked={item.show} onChange={(show) => change({ show })} />
                <RowTools name={item.name || 'this quote'} index={i} count={items.length} move={(by) => set(moveItem(items, i, by))} remove={() => set(items.filter((_, n) => n !== i))} />
              </div>
              <TextField label="What they say" long max={800} value={item.text} onChange={(text) => change({ text })} hint="Quotation marks are added for you." />
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField label="Name" max={80} value={item.name} onChange={(name) => change({ name })} />
                <TextField label="Job and company" max={100} placeholder="Head of Growth, Company" value={item.role} onChange={(role) => change({ role })} />
                <TextField label="Website" placeholder="https://" value={item.url} onChange={(url) => change({ url })} />
                <ImageField label="Photo" round value={item.photo} onChange={(photo) => change({ photo })} />
                <ImageField label="Logo" value={item.logo} onChange={(logo) => change({ logo, logoInSquare: false })} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[0, 1].map((n) => (
                  <div key={n} className="grid grid-cols-[1fr_2fr] gap-3">
                    <TextField label={`Link ${n + 1} name`} max={30} placeholder={n ? 'X' : 'Instagram'} value={item.links[n]?.label ?? ''} onChange={(label) => link(n, { label })} />
                    <TextField label="Link" placeholder="https://" value={item.links[n]?.href ?? ''} onChange={(href) => link(n, { href })} />
                  </div>
                ))}
              </div>
            </Row>
          );
        })}
      </ul>
    </>
  );
};

const FormatsEditor: React.FC<SectionProps> = ({ content, edit }) => {
  const formats = content.formats ?? DEFAULT_FORMATS;
  const { categories, items } = formats;
  const [filter, setFilter] = useState('*');
  const [adding, setAdding] = useState('');
  const set = (change: Partial<Formats>) => edit({ formats: { ...formats, ...change } });
  const setItems = (next: Format[]) => set({ items: next });
  const addCategory = () => {
    const name = adding.trim();
    if (!name || categories.some((item) => item.name.toLowerCase() === name.toLowerCase())) return;
    let id = slugify(name) || newId();
    while (categories.some((item) => item.id === id)) id += '-2';
    set({ categories: [...categories, { id, name }] });
    setAdding('');
  };
  const removeCategory = (id: string) =>
    set({ categories: categories.filter((item) => item.id !== id), items: items.map((item) => (item.category === id ? { ...item, category: '' } : item)) });
  const add = () =>
    setItems([{ id: '', name: '', category: filter === '*' ? '' : filter, video: '', shape: '9:16', tags: [], description: '', credit: '', creditUrl: '', cover: '', show: true }, ...items]);
  const options = [{ value: '', label: 'No category' }, ...categories.map((item) => ({ value: item.id, label: item.name }))];

  return (
    <>
      <Title
        title="Formats"
        action={
          <div className="flex flex-wrap gap-2">
            <a href="/formats" target="_blank" rel="noopener" className={OUTLINE}>Open the page<ExternalLink className="w-4 h-4" /></a>
            <UseOriginal changed={content.formats !== null} onClick={() => edit({ formats: null })} />
          </div>
        }
      >
        The page you send to clients so they can pick a style. Every format has its own link.
      </Title>

      <div className={`border-t ${LINE} py-8`}>
        <h3 className="text-xl">Categories</h3>
        <ul className="mt-4 space-y-2 max-w-xl">
          {categories.map((item, i) => (
            <li key={item.id} className="flex items-end gap-2">
              <div className="flex-1">
                <TextField label={`Category ${i + 1}`} max={60} value={item.name} onChange={(name) => set({ categories: replace(categories, i, { name }) })} />
              </div>
              <RowTools name={item.name} index={i} count={categories.length} move={(by) => set({ categories: moveItem(categories, i, by) })} remove={() => removeCategory(item.id)} />
            </li>
          ))}
        </ul>
        <form className="mt-4 flex items-end gap-2 max-w-xl" onSubmit={(e) => { e.preventDefault(); addCategory(); }}>
          <div className="flex-1"><TextField label="New category" max={60} value={adding} onChange={setAdding} /></div>
          <button type="submit" className={OUTLINE}><Plus className="w-4 h-4" />Add</button>
        </form>
      </div>

      <div className={`border-t ${LINE} py-8 flex flex-wrap items-end justify-between gap-4`}>
        <div className="w-64"><Dropdown label="Show formats from" value={filter} options={[{ value: '*', label: 'All categories' }, ...options]} onChange={setFilter} /></div>
        <button type="button" onClick={add} className={DARK}><Plus className="w-4 h-4" />Add a format</button>
      </div>
      <ul>
        {items.map((item, i) => {
          if (filter !== '*' && item.category !== filter) return null;
          const change = (values: Partial<Format>) => setItems(replace(items, i, values));
          return (
            <Row key={item.id || `new${items.length - i}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <Switch label="Show on the page" checked={item.show} onChange={(show) => change({ show })} />
                <RowTools name={item.name || 'this format'} index={i} count={items.length} move={(by) => setItems(moveItem(items, i, by))} remove={() => setItems(items.filter((_, n) => n !== i))} />
              </div>
              <VideoField instagram label="Bunny or Instagram link" value={item.video} shape={item.shape} onChange={(video) => change({ video })} onShape={(shape) => change({ shape })} />
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField label="Format name" max={80} value={item.name} onChange={(name) => change({ name })} hint={item.id ? `/formats/${item.id}` : 'The link is made when you save.'} />
                <Dropdown label="Category" value={item.category} options={options} onChange={(category) => change({ category })} />
                <Dropdown label="Video shape" value={item.shape} options={SHAPES} onChange={(shape) => change({ shape: shape as Format['shape'] })} />
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <TextField label="Description" long max={600} value={item.description} onChange={(description) => change({ description })} />
                <TagField tags={item.tags} onChange={(tags) => change({ tags })} />
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <TextField label="Credits" max={100} placeholder="Name of the client or creator" value={item.credit ?? ''} onChange={(credit) => change({ credit })} hint="Shows as “Credits: …” under the format. Leave it empty to hide it." />
                <TextField label="Credits link (optional)" max={500} placeholder="https://" value={item.creditUrl ?? ''} onChange={(creditUrl) => change({ creditUrl })} hint="Opens when someone clicks the credits." />
              </div>
              <div className="mt-4">
                <ImageField big label="Cover picture" value={item.cover ?? ''} onChange={(cover) => change({ cover })} />
                <p className="mt-1.5 text-sm text-slate-500">The picture in the grid. Bunny videos already have one, Instagram videos need one from you.</p>
              </div>
            </Row>
          );
        })}
      </ul>
    </>
  );
};

/** What would get lost on saving. The server drops entries without a video or a name. */
const problemsIn = (content: SiteContent): string[] => {
  const problems: string[] = [];
  const count = (n: number, one: string, many: string) => n && problems.push(n === 1 ? one : `${n} ${many}`);
  if (content.hero !== null && !toVideoUrl(content.hero)) problems.push('The intro video has no link');
  for (const [name, items] of Object.entries(content.work)) count(items.filter((item) => !toVideoUrl(item.video)).length, `A video in ${name} has no link`, `videos in ${name} have no link`);
  count((content.videos ?? []).filter((item) => !toVideoUrl(item.video) || !item.name.trim()).length, 'A client video needs a link and a name', 'client videos need a link and a name');
  count((content.quotes ?? []).filter((item) => !item.text.trim() || !item.name.trim()).length, 'A client quote needs a text and a name', 'client quotes need a text and a name');
  count((content.formats?.items ?? []).filter((item) => !toFormatVideo(item.video) || !item.name.trim()).length, 'A format needs a link and a name', 'formats need a link and a name');
  count((content.formats?.items ?? []).filter((item) => item.creditUrl?.trim() && !/^https:\/\/[^\s]+\.[^\s]+$/i.test(item.creditUrl.trim())).length, 'A credits link must start with https://', 'credits links must start with https://');
  count((content.formats?.items ?? []).filter((item) => item.creditUrl?.trim() && !item.credit?.trim()).length, 'A credits link needs a name in Credits', 'credits links need a name in Credits');
  count((content.formats?.categories ?? []).filter((item) => !item.name.trim()).length, 'A category needs a name', 'categories need a name');
  return problems;
};

const LOGIN_INPUT = 'w-full h-12 px-3 rounded-[4px] border border-slate-300 bg-white text-base placeholder:text-slate-400 focus:border-slate-900 focus:outline-none';

/** Two steps: the email address, then the 10 digit code we send to it */
const Login: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const post = async (body: object) => {
    setBusy(true);
    setNote('');
    const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    setBusy(false);
    if (response?.ok) return true;
    setNote(
      response?.status === 401 ? 'That code is not right, or it is too old. Copy it again or ask for a new one.'
        : response?.status === 429 ? 'Too many tries. Wait a minute and try again.'
          : response?.status === 503 ? 'Codes cannot be sent yet. Add RESEND_API_KEY in Netlify, then deploy again.'
            : response?.status === 502 ? 'The email could not be sent. Check in Resend that idyllproductions.com is verified.'
              : 'This did not work. Check your internet and try again.'
    );
    return false;
  };
  const askCode = async () => {
    setCode('');
    if (await post({ email })) setStep('code');
  };
  const checkCode = async (value: string) => {
    if (await post({ email, code: value })) onDone();
  };
  const typeCode = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    setCode(digits);
    if (digits.length === 10 && digits !== code && !busy) checkCode(digits);
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (step === 'email') askCode(); else checkCode(code); }} className="max-w-sm mx-auto px-6 pt-[22vh]">
      <img src="/logo-orange.png" alt="" className="w-24 h-14 object-cover -ml-1" />
      <h1 className="mt-6 text-4xl tracking-tight">Idyll admin</h1>
      {step === 'email' ? (
        <>
          <p className="mt-3 text-base text-slate-600">We send a code to your Idyll email.</p>
          <label htmlFor="admin-email" className="block mt-8 mb-1.5 text-base text-slate-600">Email</label>
          <input id="admin-email" type="email" autoComplete="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className={LOGIN_INPUT} />
        </>
      ) : (
        <>
          <p className="mt-3 text-base text-slate-600">If {email} has access, a code is on its way. Paste it here. It works for 10 minutes.</p>
          <label htmlFor="admin-code" className="block mt-8 mb-1.5 text-base text-slate-600">10 digit code</label>
          <input id="admin-code" key="code" type="text" inputMode="numeric" autoComplete="one-time-code" required autoFocus value={code} onChange={(e) => typeCode(e.target.value)} className={`${LOGIN_INPUT} !text-xl tracking-[0.12em] tabular-nums`} />
        </>
      )}
      {note && <p role="alert" className="mt-2 text-base text-red-700">{note}</p>}
      <button type="submit" disabled={busy} className={`${ORANGE} w-full !h-12 mt-4`}>{step === 'email' ? (busy ? 'Sending' : 'Send me a code') : busy ? 'Checking' : 'Log in'}</button>
      {step === 'code' && (
        <div className="mt-5 flex flex-wrap justify-between gap-3 text-base text-slate-600">
          <button type="button" disabled={busy} onClick={askCode} className="underline underline-offset-4 hover:text-slate-900">Send a new code</button>
          <button type="button" disabled={busy} onClick={() => { setStep('email'); setNote(''); }} className="underline underline-offset-4 hover:text-slate-900">Use another email</button>
        </div>
      )}
    </form>
  );
};

const SECTIONS = [
  { id: 'intro', label: 'Intro video', View: Intro },
  { id: 'work', label: 'Work videos', View: Work },
  { id: 'videos', label: 'Client videos', View: ClientVideosEditor },
  { id: 'quotes', label: 'Client quotes', View: Quotes },
  { id: 'formats', label: 'Formats', View: FormatsEditor },
];

const AdminPage: React.FC = () => {
  const [state, setState] = useState<'loading' | 'login' | 'ready' | 'offline'>('loading');
  const [saved, setSaved] = useState<SiteContent>(EMPTY_CONTENT);
  const [draft, setDraft] = useState<SiteContent>(EMPTY_CONTENT);
  const [canUndo, setCanUndo] = useState(false);
  const [section, setSection] = useState('intro');
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const take = (result: { content: SiteContent; canUndo: boolean }) => {
    setSaved(result.content);
    setDraft(result.content);
    setCanUndo(result.canUndo);
  };
  const load = useCallback(async () => {
    const response = await fetch('/api/admin/content').catch(() => null);
    if (response?.status === 401) return setState('login');
    if (!response?.ok) return setState('offline');
    take(await response.json());
    setState('ready');
  }, []);
  useEffect(() => {
    // localhost needs no login. /admin?login shows it there anyway, to try it out.
    if (isLocal() && new URLSearchParams(window.location.search).has('login')) setState('login');
    else load();
    document.body.classList.add('hide-cal-button');
    return () => document.body.classList.remove('hide-cal-button');
  }, [load]);

  const dirty = useMemo(() => JSON.stringify(saved) !== JSON.stringify(draft), [saved, draft]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const edit: Edit = (change) => {
    setNote(null);
    setDraft((before) => ({ ...before, ...change }));
  };

  const send = async (method: 'PUT' | 'POST', done: string) => {
    setBusy(true);
    const response = await fetch('/api/admin/content', { method, headers: { 'Content-Type': 'application/json' }, body: method === 'PUT' ? JSON.stringify(draft) : undefined }).catch(() => null);
    setBusy(false);
    if (response?.ok) {
      take(await response.json());
      return setNote({ text: done });
    }
    setNote({
      bad: true,
      text:
        response?.status === 401 ? 'You were logged out. Open the admin page in a new tab, log in, then save here again.'
          : response?.status === 409 ? 'Someone else saved changes in the meantime. Reload this page to see them, then make yours again.'
            : 'This was not saved. Check your internet and try again. Your changes are still here.',
    });
  };
  const save = () => {
    const problems = problemsIn(draft);
    if (problems.length) return setNote({ bad: true, text: `Not saved yet. ${problems.join('. ')}.` });
    send('PUT', isLocal() ? 'Saved on this computer.' : 'Saved. The website shows it within a minute or two.');
  };
  const logout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' }).catch(() => null);
    setState('login');
  };

  const { View } = SECTIONS.find((item) => item.id === section)!;

  if (state === 'login') return <div className="min-h-screen bg-white text-slate-900 font-inter"><Login onDone={load} /></div>;
  if (state !== 'ready')
    return (
      <div className="min-h-screen bg-white text-slate-900 font-inter px-6 pt-[22vh] text-center">
        <h1 className="text-4xl tracking-tight">Idyll admin</h1>
        <p className="mt-4 text-base text-slate-600">{state === 'loading' ? 'Loading' : 'The admin panel could not be reached. Reload the page to try again.'}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white text-slate-900 font-inter lg:grid lg:grid-cols-[240px_1fr]">
      <aside className={`lg:border-r ${LINE}`}>
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col p-4 lg:py-8 lg:px-0">
          <div className="flex items-center justify-between lg:px-6">
            <h1 className="text-xl">Idyll admin</h1>
            <a href="/" target="_blank" rel="noopener" className="lg:hidden text-base underline underline-offset-4">Open website</a>
          </div>
          <nav aria-label="Admin" className="mt-4 lg:mt-8 flex lg:flex-col overflow-x-auto scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={item.id === section ? 'page' : undefined}
                onClick={() => { setSection(item.id); window.scrollTo(0, 0); }}
                className={`shrink-0 text-left text-base px-3 lg:px-6 py-2.5 border-b-2 lg:border-b-0 lg:border-l-2 transition-colors ${
                  item.id === section ? 'border-[#FF8156] font-medium' : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="hidden lg:flex flex-col items-start gap-3 mt-auto px-6 text-base text-slate-600">
            <a href="/" target="_blank" rel="noopener" className="hover:text-slate-900">Open website</a>
            {!isLocal() && <button type="button" onClick={logout} className="hover:text-slate-900">Log out</button>}
          </div>
        </div>
      </aside>

      <main className="min-w-0">
        <div className="max-w-6xl px-4 md:px-10 pt-6 lg:pt-10 pb-40">
          {isLocal() && (
            <p className="mb-8 border border-[#FF8156] rounded-[4px] px-4 py-3 text-base">
              You are on localhost. Changes here stay on this computer. To change the real website, use the admin page there.
            </p>
          )}
          <View content={draft} edit={edit} />
        </div>
      </main>

      <div className={`fixed bottom-0 right-0 left-0 lg:left-[240px] z-30 bg-white border-t ${LINE} px-4 md:px-10 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2`}>
        <p aria-live="polite" className={`text-base ${note?.bad ? 'text-red-700' : 'text-slate-600'}`}>
          {note?.text ?? (dirty ? 'You have changes that are not saved.' : 'Everything is saved.')}
        </p>
        <div className="flex gap-2">
          {dirty ? (
            <button type="button" disabled={busy} onClick={() => { setDraft(saved); setNote(null); }} className={OUTLINE}>Cancel changes</button>
          ) : (
            canUndo && <button type="button" disabled={busy} onClick={() => send('POST', 'The last save is undone.')} className={OUTLINE}>Undo last save</button>
          )}
          <button type="button" disabled={!dirty || busy} onClick={save} className={ORANGE}>{busy ? 'Saving' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
