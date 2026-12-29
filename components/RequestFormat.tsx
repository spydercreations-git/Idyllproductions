import React, { useEffect, useRef, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { sendForm } from '../utils/sendForm';
import { BotTrap, SendError } from './FormExtras';

const INPUT = 'w-full h-12 rounded-[4px] border border-slate-300 bg-white px-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none';
const BUTTON = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[4px] bg-[#FF8156] text-white text-base font-medium whitespace-nowrap hover:bg-[#e87245] transition-colors disabled:opacity-60';
const EMPTY = { name: '', email: '', link: '', title: '', description: '' };

const Field: React.FC<{ id: string; label: string; children: React.ReactNode }> = ({ id, label, children }) => (
  <div>
    <label htmlFor={id} className="block mb-1.5 text-base text-slate-900">
      {label}
    </label>
    {children}
  </div>
);

/** Lets a visitor send us a style that is not on the Formats page. `open` counts up each time the button at the top is pressed. */
const RequestFormat: React.FC<{ open: number }> = ({ open }) => {
  const box = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [data, setData] = useState(EMPTY);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'failed' | 'sent'>('idle');

  useEffect(() => {
    if (!open) return;
    setShown(true);
    box.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [open]);
  useEffect(() => {
    if (shown) document.getElementById('format-name')?.focus({ preventScroll: true });
  }, [shown, open]);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setData({ ...data, [key]: e.target.value });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('busy');
    setState((await sendForm('format', { ...data, website })) ? 'sent' : 'failed');
  };

  return (
    <section ref={box} id="request" className="mt-20 scroll-mt-28 border-t border-slate-200 pt-10 md:pt-14 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-10">
      <div>
        <h2 className="text-3xl tracking-tight text-slate-900">Can't find your style?</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">Send us a video you like and we will look at making it a new format for you.</p>
      </div>

      {state === 'sent' ? (
        <div role="status" className="border border-slate-200 rounded-[4px] p-6 md:p-8">
          <p className="flex items-center gap-2 text-xl text-slate-900"><Check className="w-5 h-5 text-[#FF8156]" />We got your request</p>
          <p className="mt-2 text-base leading-relaxed text-slate-600">Our team will watch the video and write to you at {data.email}.</p>
          <button
            type="button"
            onClick={() => { setData({ ...EMPTY, name: data.name, email: data.email }); setState('idle'); }}
            className="mt-5 text-base font-medium underline underline-offset-4 hover:text-[#FF8156]"
          >
            Request another one
          </button>
        </div>
      ) : shown ? (
        <form onSubmit={submit} className="relative grid gap-5 sm:grid-cols-2">
          <Field id="format-name" label="Your name">
            <input id="format-name" type="text" required maxLength={150} autoComplete="name" value={data.name} onChange={set('name')} className={INPUT} />
          </Field>
          <Field id="format-email" label="Your email">
            <input id="format-email" type="email" required maxLength={200} autoComplete="email" value={data.email} onChange={set('email')} className={INPUT} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="format-link" label="Video link">
              <input id="format-link" type="url" required maxLength={500} placeholder="https://www.instagram.com/reel/..." value={data.link} onChange={set('link')} className={INPUT} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="format-title" label="Title">
              <input id="format-title" type="text" required maxLength={100} placeholder="A short name for this style" value={data.title} onChange={set('title')} className={INPUT} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="format-description" label="Description">
              <textarea id="format-description" rows={4} required maxLength={2000} placeholder="What you like about it: the captions, the speed, the way it starts" value={data.description} onChange={set('description')} className={`${INPUT} !h-auto py-2.5 leading-relaxed`} />
            </Field>
          </div>
          <BotTrap value={website} onChange={setWebsite} />
          {state === 'failed' && <div className="sm:col-span-2"><SendError email="contact@idyllproductions.com" /></div>}
          <div className="sm:col-span-2">
            <button type="submit" disabled={state === 'busy'} className={`${BUTTON} w-full sm:w-auto`}>{state === 'busy' ? 'Sending' : 'Send request'}</button>
          </div>
        </form>
      ) : (
        <div className="md:justify-self-end md:self-center">
          <button type="button" onClick={() => setShown(true)} className={BUTTON}><Plus className="w-4 h-4" />Request a new format</button>
        </div>
      )}
    </section>
  );
};

export default RequestFormat;
