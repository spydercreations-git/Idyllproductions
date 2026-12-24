import React from 'react';
import { Link } from 'react-router-dom';

interface FooterLink {
  label: string;
  href: string;
  /** Opens in a new tab */
  external?: boolean;
}

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/work' },
      { label: 'Formats', href: '/formats' },
      { label: 'Services', href: '/services' },
      { label: 'UGC Editing', href: '/ugc-video-editing' },
      { label: 'AI UGC Editing', href: '/ai-ugc-video-editing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'Brand Book', href: '/brand-book' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/idyll.productions/', external: true },
      { label: 'Twitter', href: 'https://x.com/madebyidyll', external: true },
      { label: 'Discord', href: 'https://discord.com/users/1466675809568817246', external: true },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/919373032009?text=Hi%20Idyll%20Productions,%20I%20want%20to%20discuss%20a%20video%20project',
        external: true,
      },
      {
        label: 'Email',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=harsh@idyllproductions.com',
        external: true,
      },
    ],
  },
];

const LINK_CLASS = 'inline-block py-1.5 text-base text-slate-300 hover:text-white transition-colors';

const Footer: React.FC = () => (
  <footer className="relative z-10 bg-black px-6 md:px-12 pt-16 md:pt-24 pb-24 md:pb-10 font-inter">
    <div className="max-w-7xl mx-auto">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20 pb-14 md:pb-20">
        <div>
          <Link to="/" className="inline-block" aria-label="Idyll Productions home">
            <img
              src="/logo-white-wide.png"
              alt="Idyll Productions logo"
              className="h-16 md:h-20 w-auto"
              loading="lazy"
            />
          </Link>
          <p className="mt-6 max-w-sm text-base md:text-lg leading-relaxed text-slate-400">
            High-performance video editing for modern creators, brands, and businesses.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="mb-3 text-base font-medium text-white">{column.title}</p>
              <ul>
                {column.links.map(({ label, href, external }) => (
                  <li key={label}>
                    {external ? (
                      <a
                        href={href}
                        className={LINK_CLASS}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        to={href}
                        className={LINK_CLASS}
                        // On the homepage the work section is already there, so go straight to it
                        onClick={href === '/work' ? () => document.getElementById('our-work')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) : undefined}
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* The space below keeps the right side clear of the floating "Book a call" button */}
      <div className="border-t border-white/15 pt-6 sm:pb-14 min-[1700px]:pb-0 flex flex-col sm:flex-row sm:justify-between gap-x-8 gap-y-2 text-sm text-slate-400">
        <p>© 2027 Idyll Productions. All rights reserved.</p>
        <p>Made by the Idyll Engineering Team</p>
      </div>
    </div>
  </footer>
);

export default Footer;
