// Text for the two service landing pages. The FAQs are also sent to Google as structured data (see seoConfig.ts).

export interface ServicePageContent {
  eyebrow: string;
  title: string;
  intro: string;
  includesTitle: string;
  includes: { title: string; text: string }[];
  about: { title: string; paragraphs: string[] };
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  related: { text: string; label: string; href: string };
  closing: string;
  showVideos?: boolean;
}

export const UGC_EDITING: ServicePageContent = {
  eyebrow: 'UGC video editing service',
  title: 'UGC video editing that turns raw clips into ads',
  intro:
    'Send us your raw creator footage. We cut it into UGC ads with strong hooks, clear captions and motion graphics, ready to run on TikTok, Meta and YouTube.',
  includesTitle: 'What goes into every UGC edit',
  includes: [
    { title: 'A strong opening', text: 'We find the best first line in the footage and build the first three seconds around it. Want to test a few? We can cut extra hooks for the same video.' },
    { title: 'Tight pacing', text: 'Pauses, repeats and slow parts come out, so the creator still sounds natural and the video keeps moving.' },
    { title: 'Captions', text: 'Easy to read captions in your brand style, timed to the words, for people watching with the sound off.' },
    { title: 'Product shots and B roll', text: 'Screen recordings, app zooms and product clips placed exactly where the creator talks about them.' },
    { title: 'Sound', text: 'Clean voice, the right music and sound effects that support the cut.' },
    { title: 'Every size you need', text: 'Vertical 9:16 for TikTok, Reels and Shorts, plus square and wide versions when you need them.' },
  ],
  about: {
    title: 'What is UGC video editing?',
    paragraphs: [
      'UGC stands for user generated content: videos filmed by real people on their phones, talking about a product in their own words. It works because it looks like a normal post, not an ad.',
      'UGC video editing is the step that turns those raw clips into something people watch to the end. The editor picks the best takes, puts the strongest line first, cuts the slow parts and adds captions, product shots and sound, without making it look overproduced.',
      'Idyll Productions focuses on this kind of editing for SaaS companies, apps, brands and agencies. We only edit, so you keep your own creators and we take care of everything after filming.',
    ],
  },
  steps: [
    { title: 'Send your footage', text: 'Share your raw clips, brief and brand files through Google Drive, Dropbox or whatever you already use.' },
    { title: 'We edit', text: 'One editor stays with your project and cuts the video around your product, audience and platform.' },
    { title: 'Review and run it', text: 'You leave your notes, we make the changes, and you get final files ready to upload.' },
  ],
  faqs: [
    { question: 'Do you film UGC or only edit it?', answer: 'We only edit. You bring the raw footage from your creators, team or customers, and we turn it into finished videos.' },
    { question: 'Which platforms do you edit UGC ads for?', answer: 'TikTok, Instagram Reels, Facebook, YouTube Shorts and YouTube ads. We export each video in the size and format the platform needs.' },
    { question: 'Can you edit UGC for SaaS and apps?', answer: 'Yes, that is our main focus. We combine creator footage with screen recordings, app zooms and callouts so people understand the product quickly.' },
    { question: 'Can one video be cut into several ads?', answer: 'Yes. We can make different hooks, lengths and sizes from the same footage, so you can test which one performs best.' },
    { question: 'How long does a UGC edit take?', answer: 'Most videos take about one to two days. Bigger or more complex projects can take longer, and we tell you before we start.' },
  ],
  related: { text: 'Working with AI avatars or AI generated clips?', label: 'See AI UGC video editing', href: '/ai-ugc-video-editing' },
  closing: 'Have raw UGC footage ready to edit?',
  showVideos: true,
};

export const AI_UGC_EDITING: ServicePageContent = {
  eyebrow: 'AI UGC video editing service',
  title: 'AI UGC video editing that feels human',
  intro:
    'AI can make the clips. A real editor makes people watch them. Send us your AI UGC footage and we turn it into finished ads with natural pacing, captions, B roll and sound.',
  includesTitle: 'What we fix and add in AI UGC videos',
  includes: [
    { title: 'Natural pacing', text: 'We cut the flat pauses and even rhythm that make an AI voice easy to spot, so the delivery feels more like a real person.' },
    { title: 'A strong hook', text: 'We rework the first three seconds so the video earns attention before anyone thinks about how it was made.' },
    { title: 'Covering the odd moments', text: 'Strange hands, stiff faces and lip sync slips get cut out or covered with product shots and B roll.' },
    { title: 'Captions and graphics', text: 'Clear captions, callouts and motion graphics in your brand style, not the default look of an AI tool.' },
    { title: 'Better sound', text: 'Room tone, music and sound effects, so a clean AI voice stops sounding like it was recorded nowhere.' },
    { title: 'Versions to test', text: 'Different hooks, lengths and sizes from the same clips, ready for TikTok, Meta and YouTube.' },
  ],
  about: {
    title: 'What is AI UGC video editing?',
    paragraphs: [
      'AI UGC is video made to look like user generated content, but created with AI tools: an AI avatar or creator, an AI voice, or generated clips of a product being used.',
      'The raw output is rarely ready to run. Scenes do not match, the voice stays at one level and the video often looks like every other one made with the same tool. AI UGC video editing is the work that comes after: choosing the best clips, fixing the pacing and adding captions, real product footage and sound.',
      'At Idyll Productions, people do this work. We mix your AI clips with real creator footage and screen recordings when you have them, so the final ad feels like it belongs in the feed.',
    ],
  },
  steps: [
    { title: 'Send your AI clips', text: 'Share the clips, script and brand files, along with any real footage or screen recordings you have.' },
    { title: 'We edit', text: 'An editor picks the best takes, fixes the pacing and adds everything the AI tool left out.' },
    { title: 'Review and run it', text: 'You leave your notes, we make the changes, and you get final files ready to upload.' },
  ],
  faqs: [
    { question: 'Is the editing done by AI or by people?', answer: 'By people. Your footage can come from AI tools, but a real editor cuts every video.' },
    { question: 'Which AI tools do you work with?', answer: 'Any tool that gives you a video file. If you can export the clip, we can edit it.' },
    { question: 'Can you mix AI clips with real creator footage?', answer: 'Yes, and it often gives the best result. Real product shots and screen recordings make an AI presenter easier to trust.' },
    { question: 'Can you make several versions of one AI UGC ad?', answer: 'Yes. We can cut different hooks, lengths and sizes from the same clips, so you can test which one performs best.' },
    { question: 'How long does an AI UGC edit take?', answer: 'Most videos take about one to two days. Bigger or more complex projects can take longer, and we tell you before we start.' },
  ],
  related: { text: 'Have footage from real creators instead?', label: 'See UGC video editing', href: '/ugc-video-editing' },
  closing: 'Have AI UGC clips that need a real editor?',
};
