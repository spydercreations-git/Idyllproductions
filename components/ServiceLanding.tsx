import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HlsVideo from './HlsVideo';
import { useSiteContent } from '../hooks/useSiteContent';
import type { ServicePageContent } from '../constants/servicePages';

// Same thin-line look as the Brand Book: white, no cards, no shadows
const LINE = 'border-slate-200';
const PAD = 'px-6 md:px-10 py-12 md:py-16';
const HEADING = 'text-3xl sm:text-4xl tracking-tight text-slate-900';
const TEXT = 'text-base sm:text-lg leading-relaxed text-slate-600';
const BUTTON = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[4px] text-base font-medium transition-colors';

const ServiceLanding: React.FC<{ content: ServicePageContent }> = ({ content }) => {
  const { ugcVideos } = useSiteContent();
  return (
  <div className="bg-white text-slate-900 font-inter pt-24 md:pt-32">
    <div className={`border-t ${LINE}`}>
      <div className={`max-w-7xl mx-auto xl:border-x ${LINE}`}>
        <section className="px-6 md:px-10 py-16 md:py-24">
          <p className="text-base text-slate-500">{content.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl lg:text-7xl tracking-tight leading-[1.05]">{content.title}</h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-600">{content.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className={`${BUTTON} bg-[#FF8156] text-white hover:bg-[#e87245]`}>
              Start a project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/category/ugc" className={`${BUTTON} border border-slate-300 text-slate-900 hover:border-slate-900`}>
              See our UGC work
            </Link>
          </div>
        </section>

        {content.showVideos && (
          <section aria-label="UGC videos we edited" className={`border-t ${LINE} grid grid-cols-2 md:grid-cols-4`}>
            {ugcVideos.slice(0, 4).map(({ video }, i) => (
              <div key={video} className={`relative aspect-[9/16] overflow-hidden ${LINE} ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i < 3 ? 'md:border-r' : ''}`}>
                <HlsVideo src={video} />
              </div>
            ))}
          </section>
        )}

        <section className={`border-t ${LINE}`}>
          <h2 className={`${PAD} ${HEADING}`}>{content.includesTitle}</h2>
          <div className="line-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {content.includes.map(({ title, text }) => (
              <div key={title} className="!px-6 md:!px-10">
                <h3 className="text-xl text-slate-900">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`border-t ${LINE} ${PAD} grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
          <h2 className={HEADING}>{content.about.title}</h2>
          <div className="space-y-5">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className={TEXT}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={`border-t ${LINE}`}>
          <h2 className={`${PAD} ${HEADING}`}>How it works</h2>
          <ol className="line-grid grid-cols-1 md:grid-cols-3">
            {content.steps.map(({ title, text }, i) => (
              <li key={title} className="!px-6 md:!px-10">
                <p className="text-base text-[#FF8156]">{i + 1}</p>
                <h3 className="mt-2 text-xl text-slate-900">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`border-t ${LINE} ${PAD} grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
          <h2 className={HEADING}>Common questions</h2>
          <div className="divide-y divide-slate-200">
            {content.faqs.map(({ question, answer }) => (
              <div key={question} className="py-6 first:pt-0 last:pb-0">
                <h3 className="text-xl text-slate-900">{question}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className={`border-t ${LINE} px-6 md:px-10 py-6 text-base text-slate-600`}>
          {content.related.text}{' '}
          <Link to={content.related.href} className="font-medium text-slate-900 underline underline-offset-4 hover:text-[#FF8156]">
            {content.related.label}
          </Link>
        </p>

        <section className={`border-t ${LINE} px-6 md:px-10 py-16 md:py-24 text-center`}>
          <h2 className={HEADING}>{content.closing}</h2>
          <Link to="/contact" className={`${BUTTON} mt-8 bg-[#111111] text-white hover:bg-[#FF8156]`}>
            Talk to us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  </div>
);
};

export default ServiceLanding;
