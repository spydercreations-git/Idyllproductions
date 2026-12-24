import { UGC_EDITING, AI_UGC_EDITING, type ServicePageContent } from './servicePages';

export interface PageSEO {
  path: string;
  title: string;
  description: string;
  canonical: string;
  schema?: object | object[];
  /** Works for anyone with the link, but Google is asked to leave it out */
  noindex?: boolean;
}

export const SITE_URL = 'https://idyllproductions.com';

// ─── Shared Structured Data Schemas ──────────────────────────────────────────

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  "name": "Idyll Productions",
  "url": SITE_URL,
  "logo": `${SITE_URL}/logo-black.png`,
  "description": "Idyll Productions edits UGC ads, AI UGC videos, short form content and SaaS explainers. Send us raw footage and get back videos ready to run.",
  "email": "harsh@idyllproductions.com",
  "foundingDate": "2023",
  "sameAs": [
    "https://x.com/madebyidyll",
    "https://www.instagram.com/idyll.productions/"
  ],
  "founder": {
    "@type": "Person",
    "@id": `${SITE_URL}/team/harsh#person`,
    "name": "Harsh",
    "jobTitle": "Founder and CEO",
    "url": `${SITE_URL}/team/harsh`
  },
  "employee": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/harsh#person`,
      "name": "Harsh",
      "jobTitle": "Founder and CEO",
      "url": `${SITE_URL}/team/harsh`
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/rohit#person`,
      "name": "Rohit",
      "jobTitle": "COO",
      "url": `${SITE_URL}/team/rohit`
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/zada#person`,
      "name": "Zada",
      "jobTitle": "CSO",
      "url": `${SITE_URL}/team/zada`
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/nisha#person`,
      "name": "Nisha",
      "jobTitle": "Head of Design",
      "url": `${SITE_URL}/team/nisha`
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/aarav#person`,
      "name": "Aarav",
      "jobTitle": "CFO",
      "url": `${SITE_URL}/team/aarav`
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team/blake#person`,
      "name": "Blake",
      "jobTitle": "Senior Developer",
      "url": `${SITE_URL}/team/blake`
    }
  ]
};

// Tells Google which name to show above our results
export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  "name": "Idyll Productions",
  "alternateName": "Idyll",
  "url": `${SITE_URL}/`,
  "publisher": { "@id": `${SITE_URL}/#org` }
};

const serviceSchema = (path: string, name: string, content: ServicePageContent) => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "serviceType": name,
    "description": content.intro,
    "url": `${SITE_URL}${path}`,
    "areaServed": "Worldwide",
    "provider": { "@type": "Organization", "@id": `${SITE_URL}/#org`, "name": "Idyll Productions", "url": SITE_URL }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": { "@type": "Answer", "text": answer }
    }))
  }
];

export const HARSH_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/harsh#person`,
  "name": "Harsh",
  "jobTitle": "Founder and CEO",
  "url": `${SITE_URL}/team/harsh`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const ROHIT_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/rohit#person`,
  "name": "Rohit",
  "jobTitle": "COO",
  "url": `${SITE_URL}/team/rohit`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const ZADA_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/zada#person`,
  "name": "Zada",
  "jobTitle": "CSO",
  "url": `${SITE_URL}/team/zada`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const NISHA_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/nisha#person`,
  "name": "Nisha",
  "jobTitle": "Head of Design",
  "url": `${SITE_URL}/team/nisha`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const AARAV_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/aarav#person`,
  "name": "Aarav",
  "jobTitle": "CFO",
  "url": `${SITE_URL}/team/aarav`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const BLAKE_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/team/blake#person`,
  "name": "Blake",
  "jobTitle": "Senior Developer",
  "url": `${SITE_URL}/team/blake`,
  "worksFor": {
    "@id": `${SITE_URL}/#org`
  }
};

export const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#webpage`,
  "url": `${SITE_URL}/about`,
  "name": "About Idyll Productions | Creative Studio & Team",
  "description": "Learn about Idyll Productions and meet our team: Harsh (Founder & CEO), Rohit (COO), Zada (CSO), Nisha (Head of Design), Aarav (CFO) and Blake (Senior Developer).",
  "mainEntity": {
    "@id": `${SITE_URL}/#org`
  }
};

// ─── Route to SEO Mapping ───────────────────────────────────────────────────

export const PAGE_SEO_MAP: Record<string, PageSEO> = {
  '/': {
    path: '/',
    title: 'Idyll Productions | UGC Video Editing for SaaS Brands',
    description: 'Idyll Productions edits UGC ads, AI UGC videos, short form content and SaaS explainers. Send us raw footage and get back videos ready to run.',
    canonical: `${SITE_URL}/`,
    schema: [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA],
  },
  '/ugc-video-editing': {
    path: '/ugc-video-editing',
    title: 'UGC Video Editing Service for Brands | Idyll Productions',
    description: 'UGC video editing for SaaS, apps and brands. We turn raw creator footage into ads with strong hooks, captions and motion graphics for TikTok, Meta and YouTube.',
    canonical: `${SITE_URL}/ugc-video-editing`,
    schema: serviceSchema('/ugc-video-editing', 'UGC video editing', UGC_EDITING),
  },
  '/ai-ugc-video-editing': {
    path: '/ai-ugc-video-editing',
    title: 'AI UGC Video Editing Service | Idyll Productions',
    description: 'AI UGC video editing by real editors. We turn AI avatar and AI generated clips into natural looking ads with better pacing, hooks, captions, B roll and sound.',
    canonical: `${SITE_URL}/ai-ugc-video-editing`,
    schema: serviceSchema('/ai-ugc-video-editing', 'AI UGC video editing', AI_UGC_EDITING),
  },
  '/services': {
    path: '/services',
    title: 'UGC, SaaS & Short-Form Video Editing Services | Idyll',
    description: 'Video editing services from Idyll Productions: UGC ads, AI UGC, SaaS explainers, short form clips, YouTube videos and motion graphics.',
    canonical: `${SITE_URL}/services`,
  },
  '/formats': {
    path: '/formats',
    title: 'Pick Your Video Format | Idyll Productions',
    description: 'Browse video styles, from talking head UGC to screen demos. Pick the formats you like and send them to Idyll Productions.',
    canonical: `${SITE_URL}/formats`,
  },
  '/admin': {
    path: '/admin',
    title: 'Admin | Idyll Productions',
    description: 'Idyll Productions admin panel.',
    canonical: `${SITE_URL}/admin`,
    noindex: true,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Idyll Productions',
    description: 'Contact Idyll Productions for high-performing UGC video ads, SaaS explainers, and short-form editing. Book a call or send a message today.',
    canonical: `${SITE_URL}/contact`,
  },
  '/blog': {
    path: '/blog',
    title: 'UGC Editing Guides for SaaS | Idyll Productions Blog',
    description: 'Simple guides from the Idyll Productions team on UGC editing, video ads, storytelling and keeping viewers watching.',
    canonical: `${SITE_URL}/blog`,
  },
  '/team/harsh': {
    path: '/team/harsh',
    title: 'Harsh, Founder and CEO of Idyll Productions',
    description: 'Harsh is the Founder and CEO of Idyll Productions, spearheading creative strategy, UGC ad performance, and video editing excellence for SaaS brands.',
    canonical: `${SITE_URL}/team/harsh`,
    schema: HARSH_PERSON_SCHEMA,
  },
  '/team/rohit': {
    path: '/team/rohit',
    title: 'Rohit, COO of Idyll Productions',
    description: 'Rohit is the Chief Operating Officer of Idyll Productions, managing daily operations, editors and on time delivery for every client project.',
    canonical: `${SITE_URL}/team/rohit`,
    schema: ROHIT_PERSON_SCHEMA,
  },
  '/team/zada': {
    path: '/team/zada',
    title: 'Zada, CSO of Idyll Productions',
    description: 'Zada is the Chief Sales Officer of Idyll Productions, leading client relationships, partnerships, and brand growth for modern SaaS teams.',
    canonical: `${SITE_URL}/team/zada`,
    schema: ZADA_PERSON_SCHEMA,
  },
  '/team/nisha': {
    path: '/team/nisha',
    title: 'Nisha, Head of Design at Idyll Productions',
    description: 'Nisha is the Head of Design at Idyll Productions. She leads our brand identity and creates the thumbnails and graphics that go with our videos.',
    canonical: `${SITE_URL}/team/nisha`,
    schema: NISHA_PERSON_SCHEMA,
  },
  '/team/blake': {
    path: '/team/blake',
    title: 'Blake, Senior Developer at Idyll Productions',
    description: 'Blake is the Senior Developer at Idyll Productions. He works on our website and internal tools, and is the person to contact about bugs.',
    canonical: `${SITE_URL}/team/blake`,
    schema: BLAKE_PERSON_SCHEMA,
  },
  '/team/aarav': {
    path: '/team/aarav',
    title: 'Aarav, CFO of Idyll Productions',
    description: 'Aarav is the Chief Financial Officer of Idyll Productions, looking after budgets, client billing and payments to our editors.',
    canonical: `${SITE_URL}/team/aarav`,
    schema: AARAV_PERSON_SCHEMA,
  },
  '/about': {
    path: '/about',
    title: 'About Idyll Productions | UGC Video Editing Studio',
    description: 'Meet Idyll Productions, a remote video editing studio. We edit UGC ads, SaaS videos and short form content for creators, brands and agencies.',
    canonical: `${SITE_URL}/about`,
    schema: ABOUT_PAGE_SCHEMA,
  },
  '/socials': {
    path: '/socials',
    title: 'Socials & Community | Idyll Productions',
    description: 'Follow Idyll Productions on Instagram, YouTube and X for behind the scenes content and video editing tips.',
    canonical: `${SITE_URL}/socials`,
  },
  '/work': {
    path: '/work',
    title: 'Our Work | Idyll Productions',
    description: 'Watch videos edited by Idyll Productions: UGC ads, short form content, long form videos, SaaS explainers, gaming edits and montages.',
    canonical: `${SITE_URL}/work`,
  },
  '/category/ugc': {
    path: '/category/ugc',
    title: 'UGC Video Ads Portfolio | Idyll Productions',
    description: 'See UGC ads edited by Idyll Productions: creator footage cut with strong hooks, captions and motion graphics for TikTok, Meta and YouTube.',
    canonical: `${SITE_URL}/category/ugc`,
  },
  '/category/short-form-content': {
    path: '/category/short-form-content',
    title: 'Short-Form Video Editing Portfolio | Idyll Productions',
    description: 'See Reels, Shorts and TikToks edited by Idyll Productions, cut for fast pacing, clear captions and strong retention.',
    canonical: `${SITE_URL}/category/short-form-content`,
  },
  '/category/long-form': {
    path: '/category/long-form',
    title: 'Long-Form Video Editing Portfolio | Idyll Productions',
    description: 'See YouTube and storytelling videos edited by Idyll Productions, paced to keep viewers watching to the end.',
    canonical: `${SITE_URL}/category/long-form`,
  },
  '/category/saas-tech-videos': {
    path: '/category/saas-tech-videos',
    title: 'SaaS & Tech Video Editing Portfolio | Idyll Productions',
    description: 'See product demos, explainers and software walkthroughs edited by Idyll Productions for SaaS and tech brands.',
    canonical: `${SITE_URL}/category/saas-tech-videos`,
  },
  '/category/gaming-content': {
    path: '/category/gaming-content',
    title: 'Gaming Video Editing Portfolio | Idyll Productions',
    description: 'See gaming edits and stream highlights by Idyll Productions, with fast, energetic cuts made for sharing.',
    canonical: `${SITE_URL}/category/gaming-content`,
  },
  '/category/rhythmic-montage': {
    path: '/category/rhythmic-montage',
    title: 'Rhythmic Montage Editing Portfolio | Idyll Productions',
    description: 'See cinematic montages edited by Idyll Productions, built around music, motion and color grading.',
    canonical: `${SITE_URL}/category/rhythmic-montage`,
  },
  '/apply': {
    path: '/apply',
    title: 'Join Our Team | Video Editor Application | Idyll Productions',
    description: 'Apply to join Idyll Productions as a professional video editor. Work on high-impact projects for top creators, SaaS companies, and brands.',
    canonical: `${SITE_URL}/apply`,
  },
  '/brand-book': {
    path: '/brand-book',
    title: 'Brand Guidelines & Identity Standards | Idyll Productions',
    description: 'Official brand book, visual guidelines, identity standards, and creative principles of Idyll Productions.',
    canonical: `${SITE_URL}/brand-book`,
  },
  '/blog/how-to-start-video-editing-journey': {
    path: '/blog/how-to-start-video-editing-journey',
    title: 'How to Start Video Editing: Beginner Guide | Idyll Productions',
    description: 'New to video editing? Learn how to choose a goal, prepare your footage, pick software and finish your first edit with this simple beginner guide.',
    canonical: `${SITE_URL}/blog/how-to-start-video-editing-journey`,
  },
};

export const NOT_FOUND_SEO: PageSEO = {
  path: '/404',
  noindex: true,
  title: '404 - Page Not Found | Idyll Productions',
  description: 'The page you are looking for does not exist or has been moved. Explore Idyll Productions video editing services and portfolio.',
  canonical: `${SITE_URL}/404`,
};

export function getPageSEO(pathname: string): PageSEO {
  // Normalize pathname: remove trailing slash if not root
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (cleanPath.startsWith('/formats/')) return PAGE_SEO_MAP['/formats'];
  return PAGE_SEO_MAP[cleanPath] || NOT_FOUND_SEO;
}
