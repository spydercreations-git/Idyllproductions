import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TEAM } from '../constants/team';

const LINE = 'border-slate-200';

const TeamPage: React.FC<{ id: string }> = ({ id }) => {
  const person = TEAM[id];
  const others = Object.entries(TEAM).filter(([key]) => key !== id);
  return (
    <div className="bg-white text-slate-900 font-inter pt-24 md:pt-32">
      <div className={`border-t ${LINE}`}>
        <div className={`max-w-6xl mx-auto xl:border-x ${LINE}`}>
          <div className="px-6 md:px-10 pt-8">
            <Link to="/about" className="inline-flex items-center gap-2 text-base text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              About us
            </Link>
          </div>

          <section className="px-6 md:px-10 py-12 md:py-20">
            <p className="text-base text-[#C2471A]">{person.role}</p>
            <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08]">{person.title}</h1>
          </section>

          <section className={`border-t ${LINE} grid md:grid-cols-[1.8fr_1fr]`}>
            <div className={`px-6 md:px-10 py-10 md:py-14 space-y-5 md:border-r ${LINE}`}>
              {person.bio.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-slate-600">{paragraph}</p>
              ))}
              <Link
                to="/contact"
                className="!mt-9 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[4px] bg-[#FF8156] text-white text-base font-medium hover:bg-[#e87245] transition-colors"
              >
                {person.contactLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className={`px-6 md:px-10 py-10 md:py-14 border-t md:border-t-0 ${LINE}`}>
              <h2 className="text-xl">Works on</h2>
              <ul className="mt-3 space-y-2 text-base text-slate-600">
                {person.worksOn.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h2 className="mt-8 text-xl">Email</h2>
              <ul className="mt-3 space-y-4 text-base">
                {person.emails.map(({ address, label }) => (
                  <li key={address}>
                    {label && <span className="block text-slate-500">{label}</span>}
                    <a href={`mailto:${address}`} className="text-slate-900 underline underline-offset-4 break-all hover:text-[#FF8156] transition-colors">
                      {address}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <nav aria-label="More of the team" className={`border-t ${LINE} grid grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200`}>
            {others.map(([key, other]) => (
              <Link key={key} to={`/team/${key}`} className="group bg-white px-6 md:px-10 lg:pr-4 py-8 last:col-span-2 lg:last:col-span-1">
                <span className="block text-xl group-hover:text-[#FF8156] transition-colors">{other.name}</span>
                <span className="block mt-1 text-base text-slate-500">{other.role}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
