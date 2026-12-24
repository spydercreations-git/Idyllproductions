export interface TeamProfile {
  name: string;
  /** Page heading */
  title: string;
  role: string;
  bio: string[];
  worksOn: string[];
  /** Public addresses for this person. `label` says what each one is for when there are several */
  emails: { address: string; label?: string }[];
  contactLabel: string;
}

export const TEAM: Record<string, TeamProfile> = {
  harsh: {
    name: 'Harsh',
    title: 'Harsh, Founder and CEO of Idyll Productions',
    role: 'Founder and Chief Executive Officer',
    bio: [
      'Harsh founded Idyll Productions to build the most dependable creative video editing partner for modern SaaS companies, brands, and creators. Having spent years editing high-impact videos deep in the trenches, he witnessed firsthand how missed deadlines and inconsistent communication plagued the creative industry.',
      "Under Harsh's leadership, Idyll Productions runs on clear delivery systems, open communication, and edits made to perform. He oversees brand strategy, creative standards, and partnerships across our global roster of clients.",
    ],
    worksOn: ['Creative direction', 'Client partnerships', 'Editing standards'],
    emails: [{ address: 'harsh@idyllproductions.com' }],
    contactLabel: 'Book a call with Harsh',
  },
  rohit: {
    name: 'Rohit',
    title: 'Rohit, COO of Idyll Productions',
    role: 'Chief Operating Officer',
    bio: [
      "Rohit is the Chief Operating Officer of Idyll Productions. He oversees the studio's production from start to finish: which editor takes which project, quality checks, and client delivery schedules.",
      'He keeps every project organized, so deadlines are met and clients always know where their videos stand, even when many of them run at once.',
    ],
    worksOn: ['Project delivery', 'Editor planning', 'Quality checks'],
    emails: [{ address: 'rohit@idyllproductions.com' }],
    contactLabel: 'Contact operations',
  },
  zada: {
    name: 'Zada',
    title: 'Zada, CSO of Idyll Productions',
    role: 'Chief Sales Officer',
    bio: [
      'Zada is the Chief Sales Officer of Idyll Productions, leading business development, partnerships, and client relationships with SaaS companies, creator networks, and digital brands.',
      'Talk to Zada about what you want your videos to do, how many you need, and how a monthly editing plan could work for your team.',
    ],
    worksOn: ['New clients', 'Partnerships', 'Monthly editing plans'],
    emails: [{ address: 'sales@idyllproductions.com' }],
    contactLabel: 'Talk to Zada',
  },
  nisha: {
    name: 'Nisha',
    title: 'Nisha, Head of Design at Idyll Productions',
    role: 'Head of Design',
    bio: [
      'Nisha leads design at Idyll Productions. She looks after the visual identity of the studio and creates the thumbnails, graphics, and post designs that go with our videos.',
      'She works side by side with our editors. When a video needs a title card, a custom graphic, or an on screen element in the right brand style, it goes through her, so the design and the edit feel like one piece.',
    ],
    worksOn: ['Brand identity', 'Thumbnails', 'Graphics for videos'],
    emails: [{ address: 'nisha@idyllproductions.com' }],
    contactLabel: 'Start a project',
  },
  aarav: {
    name: 'Aarav',
    title: 'Aarav, CFO of Idyll Productions',
    role: 'Chief Financial Officer',
    bio: [
      'Aarav is the Chief Financial Officer of Idyll Productions. He looks after the money side of the studio: budgets, financial planning, client billing, and payments to our editors.',
      'His job is to keep things clear. Clients know what they are paying for, invoices stay in order, and editors get paid for their work.',
    ],
    worksOn: ['Budgets and planning', 'Client billing', 'Editor payments'],
    emails: [
      { label: 'Invoices and bills', address: 'billing@idyllproductions.com' },
      { label: 'Payments', address: 'payments@idyllproductions.com' },
      { label: 'Aarav directly', address: 'aarav@idyllproductions.com' },
    ],
    contactLabel: 'Contact us',
  },
  blake: {
    name: 'Blake',
    title: 'Blake, Senior Developer at Idyll Productions',
    role: 'Senior Developer',
    bio: [
      'Blake is the Senior Developer at Idyll Productions and part of our engineering team. He works on the code behind the studio, from our website to the tools our team uses for everyday work.',
      'If something on our site is broken, slow, or confusing, Blake is the person to tell. Send him what you saw and which page you were on, and he will look into it.',
    ],
    worksOn: ['Website', 'Internal tools', 'Bug fixes'],
    emails: [
      { label: 'Blake directly', address: 'blake@idyllproductions.com' },
      { label: 'Engineering team', address: 'engineering@idyllproductions.com' },
      { label: 'Developers', address: 'developers@idyllproductions.com' },
      { label: 'Technical questions', address: 'tech@idyllproductions.com' },
      { label: 'Report a bug', address: 'bugs@idyllproductions.com' },
    ],
    contactLabel: 'Contact us',
  },
};
