import type { Formats, Quote, VideoTestimonial } from '../shared/content.mjs';

// What the site shows until something is saved in the admin panel.

const quote = (q: Partial<Quote> & Pick<Quote, 'id' | 'text' | 'name' | 'show'>): Quote => ({
  role: '', url: '', photo: '', logo: '', logoInSquare: false, links: [], ...q,
});

// `show: false` = this client hasn't said yes to the text yet, so the public site leaves it out
export const DEFAULT_QUOTES: Quote[] = [
  quote({
    id: 'yev-marusenko',
    text: 'Working with Harsh was a great experience. He helped us put together a launch video and was incredibly quick with the turnaround. Communication was smooth, and he understood exactly what we needed without much back and forth.',
    show: true,
    name: 'Yev Marusenko',
    role: 'Head of Growth Marketing, Uare.ai',
    logo: '/uare-logo.svg',
  }),
  quote({
    id: 'richard',
    text: 'We love working with Idyll. We send the footage over and it comes back ready to run.',
    show: true,
    name: 'Richard',
    role: 'Launchpoint',
    logo: '/launchpoint-logo.png',
    logoInSquare: true,
  }),
  quote({
    id: 'bryce-and-brandy',
    text: 'Idyll takes care of the edit so we can focus on creating. We love working with them.',
    show: true,
    name: 'Bryce and Brandy',
    role: 'UGC creators',
    photo: '/bryce-brandy.jpg',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/brycebrandyugc/' },
      { label: 'X', href: 'https://x.com/BryceBrandyUGC' },
    ],
  }),
  quote({
    id: 'everygen',
    text: "Harsh has been great to work with. He's easy to communicate with, understands the style we're looking for, and always puts effort into getting the edits right. Really appreciate having him on the team.",
    show: true,
    name: 'Everygen.ai',
    url: 'https://everygen.ai',
    logo: '/everygen-logo.png',
  }),
  quote({
    id: 'evo-marketing',
    text: "Idyll has been really helpful with our content production. They understand the direction we're going for and make the process easy for everyone.",
    show: false,
    name: 'Evo Marketing',
    url: 'https://www.evomarketing.co',
    logo: '/evo-logo.png',
  }),
];

/** Stand-in clips, NOT clients. Only localhost shows them, until the first real video is added in the admin panel. */
export type VideoItem = VideoTestimonial & { poster?: string; focus?: string };
const sample = (id: string, video: string, shape: VideoItem['shape'], focus: string, name: string, role: string, company: string, words: string): VideoItem => ({
  id, video, shape, focus, name: `${name} (sample)`, role, company, quote: words, poster: video.replace('.mp4', '.jpg'), logo: '', url: '', show: true,
});
export const SAMPLE_VIDEOS: VideoItem[] = [
  sample('s1', '/process/kitchen.mp4', '9:16', '15% 50%', 'Anna', 'Marketing Lead', 'Company One', 'The edit was ready the next day.'),
  sample('s2', '/process/curly.mp4', '9:16', '85% 50%', 'Maria', 'Founder', 'Company Two', 'They just get our style.'),
  sample('s3', '/process/plaid.mp4', '16:9', '', 'Tom', 'Head of Growth', 'Company Three', 'We send the footage and get back ads we can run. It is that simple.'),
  sample('s4', '/process/shirt.mp4', '9:16', '69% 50%', 'James', 'Content Manager', 'Company Four', 'Fast and easy to talk to.'),
];

// More formats are added in the admin panel
export const DEFAULT_FORMATS: Formats = {
  categories: [
    { id: 'talking-head', name: 'Talking head' },
    { id: 'conversation', name: 'Conversation' },
    { id: 'screen-demo', name: 'Screen demo' },
  ],
  items: [
    {
      id: 'talk-clip-with-cutaways',
      name: 'Talk clip with cutaways',
      category: 'talking-head',
      video: 'https://www.instagram.com/reel/DhgCPbZK4Kr/',
      shape: '9:16',
      tags: ['Talking head', 'B roll', 'Screenshots'],
      description: 'A strong moment from a talk or podcast, with old photos and screenshots cut in as they are mentioned. Good for founder stories.',
      credit: 'a16z',
      creditUrl: 'https://www.instagram.com/a16z/',
      show: true,
    },
  ],
};
