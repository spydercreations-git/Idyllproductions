import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ChevronDown, Trash2, X } from 'lucide-react';
import ClickVideo from '../ClickVideo';
import { isInstagram, posterFor, toFormatVideo, toVideoUrl, type Shape } from '../../shared/content.mjs';

export const BUTTON = 'inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[4px] text-base font-medium whitespace-nowrap transition-colors disabled:opacity-40 disabled:pointer-events-none';
export const OUTLINE = `${BUTTON} border border-slate-300 text-slate-900 hover:border-slate-900`;
export const DARK = `${BUTTON} bg-[#111111] text-white hover:bg-black`;
export const ORANGE = `${BUTTON} bg-[#FF8156] text-white hover:bg-[#e87245]`;
const INPUT = 'w-full rounded-[4px] border border-slate-300 bg-white px-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none';

interface TextProps { label: string; value: string; onChange: (value: string) => void; placeholder?: string; long?: boolean; max?: number; hint?: string }
export const TextField: React.FC<TextProps> = ({ label, value, onChange, placeholder, long, max, hint }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5 text-base text-slate-600">{label}</label>
      {long ? (
        <textarea id={id} rows={3} maxLength={max} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${INPUT} py-2.5 leading-relaxed`} />
      ) : (
        <input id={id} type="text" maxLength={max} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${INPUT} h-11`} />
      )}
      {hint && <p className="mt-1.5 text-sm text-slate-500">{hint}</p>}
    </div>
  );
};

interface Option { value: string; label: string }
export const Dropdown: React.FC<{ label: string; value: string; options: Option[]; onChange: (value: string) => void }> = ({ label, value, options, onChange }) => {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const current = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const show = () => {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
    setOpen(true);
  };
  const choose = (option?: Option) => {
    if (option) onChange(option.value);
    setOpen(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Tab') return setOpen(false);
    if (!['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    if (!open) return show();
    if (e.key === 'ArrowDown') setActive((n) => Math.min(options.length - 1, n + 1));
    else if (e.key === 'ArrowUp') setActive((n) => Math.max(0, n - 1));
    else choose(options[active]);
  };

  return (
    <div ref={box} className="relative">
      <span id={`${id}l`} className="block mb-1.5 text-base text-slate-600">{label}</span>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}o`}
        aria-labelledby={`${id}l ${id}v`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`${INPUT} h-11 flex items-center justify-between gap-2 text-left`}
      >
        <span id={`${id}v`} className={`truncate ${current ? '' : 'text-slate-400'}`}>{current?.label ?? 'Choose'}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul id={`${id}o`} role="listbox" aria-labelledby={`${id}l`} data-lenis-prevent className="absolute z-20 inset-x-0 top-full mt-1 max-h-64 overflow-y-auto rounded-[4px] border border-slate-900 bg-white py-1">
          {options.map((option, i) => (
            <li
              key={option.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={option.value === value}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(option)}
              className={`flex items-center justify-between gap-2 px-3 py-2 text-base cursor-pointer ${i === active ? 'bg-slate-100' : ''}`}
            >
              {option.label}
              {option.value === value && <Check className="w-4 h-4 text-[#FF8156] shrink-0" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const Switch: React.FC<{ label: string; checked: boolean; onChange: (checked: boolean) => void }> = ({ label, checked, onChange }) => (
  <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-left text-base text-slate-900">
    <span className={`relative w-11 h-6 rounded-[4px] shrink-0 transition-colors ${checked ? 'bg-[#FF8156]' : 'bg-slate-300'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-[3px] bg-white transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </span>
    {label}
  </button>
);

export const TagField: React.FC<{ tags: string[]; onChange: (tags: string[]) => void }> = ({ tags, onChange }) => {
  const id = useId();
  const [text, setText] = useState('');
  const add = () => {
    const fresh = text.split(',').map((tag) => tag.trim()).filter((tag) => tag && !tags.includes(tag));
    if (fresh.length) onChange([...tags, ...new Set(fresh)].slice(0, 12));
    setText('');
  };
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5 text-base text-slate-600">Tags</label>
      <div className="flex flex-wrap items-center gap-1.5 rounded-[4px] border border-slate-300 p-1.5 focus-within:border-slate-900">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 h-8 pl-2.5 pr-1 rounded-[4px] bg-slate-100 text-base">
            {tag}
            <button type="button" aria-label={`Remove tag ${tag}`} onClick={() => onChange(tags.filter((item) => item !== tag))} className="p-1 hover:text-[#C2471A]"><X className="w-3.5 h-3.5" /></button>
          </span>
        ))}
        <input
          id={id}
          type="text"
          value={text}
          maxLength={60}
          placeholder={tags.length ? '' : 'Type a tag and press Enter'}
          onChange={(e) => setText(e.target.value)}
          onBlur={add}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
            if (e.key === 'Backspace' && !text && tags.length) onChange(tags.slice(0, -1));
          }}
          className="flex-1 min-w-[140px] h-8 px-1.5 text-base placeholder:text-slate-400 focus:outline-none"
        />
      </div>
    </div>
  );
};

/** Paste any Bunny link. Shows the still picture at once, so a wrong link is noticed before saving. */
export const VideoField: React.FC<{ value: string; shape: Shape; onChange: (video: string) => void; onShape?: (shape: Shape) => void; label?: string; instagram?: boolean }> = ({ value, shape, onChange, onShape, label = 'Bunny video link', instagram }) => {
  const read = instagram ? toFormatVideo : toVideoUrl;
  const id = useId();
  const [text, setText] = useState(value);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const pasted = useRef(false);
  useEffect(() => { setText((before) => (read(before) === value ? before : value)); setMissing(false); setPlaying(false); }, [value]);
  const wrong = text.trim() !== '' && !read(text);
  const poster = posterFor(value);

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className={`relative shrink-0 overflow-hidden rounded-[4px] bg-slate-100 ${shape === '16:9' ? 'w-52 aspect-video' : 'w-28 aspect-[9/16]'}`}>
        {isInstagram(value) && (
          <a href={value} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex items-center justify-center p-2 text-center text-sm text-slate-600 underline underline-offset-4">On Instagram</a>
        )}
        {value && !missing && !isInstagram(value) && <ClickVideo src={value} poster={poster} label="Play" playing={playing} onPlay={() => setPlaying(true)} onEnd={() => setPlaying(false)} />}
        {poster && (
          // Finds out if the video exists and whether it is tall or wide
          <img
            key={poster}
            src={poster}
            alt=""
            className="hidden"
            onError={() => setMissing(true)}
            onLoad={(e) => {
              if (pasted.current) onShape?.(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight ? '16:9' : '9:16');
              pasted.current = false;
            }}
          />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <label htmlFor={id} className="block mb-1.5 text-base text-slate-600">{label}</label>
        <input
          id={id}
          type="text"
          value={text}
          spellCheck={false}
          placeholder={instagram ? 'Paste a link from Bunny or Instagram' : 'Paste the link from Bunny'}
          aria-invalid={wrong || missing}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            setText(e.target.value);
            const video = read(e.target.value);
            if (video && video !== value) { pasted.current = true; onChange(video); }
            if (!e.target.value.trim()) onChange('');
          }}
          className={`${INPUT} h-11 ${wrong || missing ? '!border-red-600' : ''}`}
        />
        {wrong && <p role="alert" className="mt-1.5 text-base text-red-700">{instagram ? 'This is not a Bunny or Instagram video link.' : 'This is not a Bunny video link. Copy it again from Bunny.'}</p>}
        {missing && !wrong && <p role="alert" className="mt-1.5 text-base text-red-700">Bunny has no video at this link. It may still be processing, or it is in another library.</p>}
      </div>
    </div>
  );
};

/** Makes pictures small before they are sent, so the site stays fast */
const shrink = async (file: File, max: number): Promise<Blob> => {
  const url = URL.createObjectURL(file);
  try {
    const picture = new Image();
    picture.src = url;
    await picture.decode();
    const scale = Math.min(1, max / Math.max(picture.naturalWidth || 480, picture.naturalHeight || 480));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round((picture.naturalWidth || 480) * scale));
    canvas.height = Math.max(1, Math.round((picture.naturalHeight || 480) * scale));
    canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('no picture'))), max > 480 ? 'image/jpeg' : 'image/png', 0.85));
  } finally {
    URL.revokeObjectURL(url);
  }
};

export const ImageField: React.FC<{ label: string; value: string; round?: boolean; big?: boolean; onChange: (value: string) => void }> = ({ label, value, round, big, onChange }) => {
  const id = useId();
  const [state, setState] = useState<'' | 'busy' | 'failed'>('');
  const upload = async (file?: File) => {
    if (!file) return;
    setState('busy');
    try {
      const response = await fetch('/api/media', { method: 'POST', body: await shrink(file, big ? 1100 : 480) });
      const result = await response.json();
      if (!result.ok) throw new Error();
      onChange(result.url);
      setState('');
    } catch {
      setState('failed');
    }
  };
  return (
    <div>
      <span className="block mb-1.5 text-base text-slate-600">{label}</span>
      <div className="flex flex-wrap items-center gap-2">
        {value && <img src={value} alt="" className={round ? 'w-11 h-11 rounded-full object-cover bg-slate-100' : 'h-11 max-w-[140px] object-contain'} />}
        <label htmlFor={id} className={`${OUTLINE} cursor-pointer focus-within:border-slate-900 ${state === 'busy' ? 'opacity-40 pointer-events-none' : ''}`}>
          {state === 'busy' ? 'Uploading' : value ? 'Change' : 'Upload'}
          <input id={id} type="file" accept="image/*" className="sr-only" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }} />
        </label>
        {value && <button type="button" onClick={() => onChange('')} className={`${BUTTON} text-slate-600 hover:text-[#C2471A] !px-2`}>Remove</button>}
      </div>
      {state === 'failed' && <p role="alert" className="mt-1.5 text-base text-red-700">This picture could not be uploaded. Try a PNG or JPG.</p>}
    </div>
  );
};

/** Up, down and delete for one entry in a list */
export const RowTools: React.FC<{ name: string; index: number; count: number; move: (by: -1 | 1) => void; remove: () => void }> = ({ name, index, count, move, remove }) => {
  const [sure, setSure] = useState(false);
  const icon = 'w-11 h-11 inline-flex items-center justify-center rounded-[4px] border border-slate-300 text-slate-900 hover:border-slate-900 disabled:opacity-30 disabled:pointer-events-none transition-colors';
  return (
    <div className="flex items-center gap-2" onMouseLeave={() => setSure(false)}>
      <button type="button" aria-label={`Move ${name} up`} disabled={index === 0} onClick={() => move(-1)} className={icon}><ArrowUp className="w-4 h-4" /></button>
      <button type="button" aria-label={`Move ${name} down`} disabled={index === count - 1} onClick={() => move(1)} className={icon}><ArrowDown className="w-4 h-4" /></button>
      {sure ? (
        <button type="button" autoFocus onBlur={() => setSure(false)} onClick={remove} className={`${BUTTON} bg-red-700 text-white`}>Delete?</button>
      ) : (
        <button type="button" aria-label={`Delete ${name}`} onClick={() => setSure(true)} className={icon}><Trash2 className="w-4 h-4" /></button>
      )}
    </div>
  );
};

export const moveItem = <T,>(items: T[], index: number, by: -1 | 1): T[] => {
  const next = [...items];
  const [item] = next.splice(index, 1);
  next.splice(index + by, 0, item);
  return next;
};
