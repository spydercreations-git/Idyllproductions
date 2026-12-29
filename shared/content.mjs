// Rules for everything the admin panel can save. Used by the admin page and, as the real gatekeeper, by the server.

const BUNNY = 'https://vz-caf49a9b-97a.b-cdn.net'; // Idyll's Bunny Stream library
const GUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

export const WORK_CATEGORIES = ['UGC', 'Short-Form Content', 'Long-Form', 'SaaS & Tech Videos', 'Gaming Content', 'Rhythmic Montage'];

/** Turns any Bunny link (share page, embed, dashboard, playlist) or video id into one that plays. '' when it isn't a video. */
export function toVideoUrl(input) {
  const text = String(input ?? '').trim();
  const id = text.match(GUID)?.[0].toLowerCase();
  if (id && text.length === id.length) return `${BUNNY}/${id}/playlist.m3u8`;
  let url;
  try {
    url = new URL(text);
  } catch {
    return '';
  }
  if (url.protocol !== 'https:' || url.username || text.length > 500) return '';
  const on = (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`);
  if (id && (on('mediadelivery.net') || on('bunny.net'))) return `${BUNNY}/${id}/playlist.m3u8`;
  if (id && on('b-cdn.net') && !url.pathname.endsWith('.mp4')) return `https://${url.hostname}/${id}/playlist.m3u8`;
  return /\.(m3u8|mp4)$/i.test(url.pathname) ? url.href : '';
}

const REEL = /^https:\/\/(?:www\.|m\.)?instagram\.com\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]{5,40})(?:[/?#]|$)/i;

/** Formats can also show a public Instagram video, in Instagram's own player */
export function toFormatVideo(input) {
  const code = String(input ?? '').trim().match(REEL)?.[1];
  return code ? `https://www.instagram.com/reel/${code}/` : toVideoUrl(input);
}
export const isInstagram = (video) => REEL.test(String(video ?? ''));
export const instagramEmbed = (video) => `${toFormatVideo(video)}embed/`;

/** Bunny makes a still picture for every video */
export function posterFor(video) {
  const match = String(video ?? '').match(/^(https:\/\/[^/]+\.b-cdn\.net\/[0-9a-f-]{36})\//i);
  return match ? `${match[1]}/thumbnail.jpg` : '';
}

export const slugify = (text) =>
  String(text ?? '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

export const EMPTY_CONTENT = { version: 0, hero: null, work: {}, videos: null, quotes: null, formats: null };

const text = (value, max) => String(value ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);

const webUrl = (value) => {
  try {
    const url = new URL(text(value, 500));
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
};

// A picture that is part of the site (/uare-logo.svg), one uploaded in the panel (/api/media/…) or an https link
const image = (value) => {
  const path = text(value, 500);
  return /^\/(?!\/)[\w./-]+$/.test(path) && !path.includes('..') ? path : webUrl(path);
};

const list = (value, max, clean) => (Array.isArray(value) ? value.slice(0, max).map(clean).filter(Boolean) : []);
const shape = (value) => (value === '16:9' ? '16:9' : '9:16');

// Ids are part of the links sent to clients, so they stay as they are and only clashes get a number
const uniqueIds = (items) => {
  const seen = new Set();
  return items.map((item) => {
    const base = slugify(item.id) || slugify(item.name) || 'item';
    let id = base;
    for (let n = 2; seen.has(id); n++) id = `${base}-${n}`;
    seen.add(id);
    return { ...item, id };
  });
};

/** Returns only known fields with safe values. Anything else that was sent is dropped. */
export function cleanContent(input) {
  const source = input && typeof input === 'object' ? input : {};
  const work = {};
  for (const name of WORK_CATEGORIES) {
    if (Array.isArray(source.work?.[name])) {
      work[name] = list(source.work[name], 60, (item) => {
        const video = toVideoUrl(item?.video);
        return video && { video, views: text(item.views, 12), likes: text(item.likes, 12) };
      });
    }
  }

  let formats = null;
  if (source.formats && typeof source.formats === 'object') {
    const categories = uniqueIds(
      list(source.formats.categories, 40, (item) => text(item?.name, 60) && { id: text(item.id, 60), name: text(item.name, 60) })
    );
    const known = new Set(categories.map((category) => category.id));
    formats = {
      categories,
      items: uniqueIds(
        list(source.formats.items, 300, (item) => {
          const video = toFormatVideo(item?.video);
          const name = text(item?.name, 80);
          if (!video || !name) return null;
          return {
            id: text(item.id, 60),
            name,
            category: known.has(item.category) ? item.category : '',
            video,
            shape: shape(item.shape),
            tags: [...new Set(list(item.tags, 12, (tag) => text(tag, 30)))],
            description: text(item.description, 600),
            credit: text(item.credit, 100),
            creditUrl: webUrl(item.creditUrl),
            cover: image(item.cover),
            show: item.show !== false,
          };
        })
      ),
    };
  }

  return {
    version: Number.isInteger(source.version) ? source.version : 0,
    hero: toVideoUrl(source.hero) || null,
    work,
    videos: Array.isArray(source.videos)
      ? uniqueIds(
          list(source.videos, 40, (item) => {
            const video = toVideoUrl(item?.video);
            const name = text(item?.name, 80);
            return (
              video &&
              name && {
                id: text(item.id, 60),
                video,
                shape: shape(item.shape),
                name,
                role: text(item.role, 80),
                company: text(item.company, 80),
                logo: image(item.logo),
                url: webUrl(item.url),
                quote: text(item.quote, 300),
                show: item.show === true,
              }
            );
          })
        )
      : null,
    quotes: Array.isArray(source.quotes)
      ? uniqueIds(
          list(source.quotes, 60, (item) => {
            const name = text(item?.name, 80);
            const words = text(item?.text, 800);
            return (
              name &&
              words && {
                id: text(item.id, 60),
                text: words,
                name,
                role: text(item.role, 100),
                url: webUrl(item.url),
                photo: image(item.photo),
                logo: image(item.logo),
                logoInSquare: item.logoInSquare === true,
                links: list(item.links, 4, (link) => {
                  const href = webUrl(link?.href);
                  const label = text(link?.label, 30);
                  return href && label && { label, href };
                }),
                show: item.show === true,
              }
            );
          })
        )
      : null,
    formats,
  };
}

/** What visitors may see: hidden testimonials and formats never leave the server. */
export function publicContent(content) {
  const shown = (items) => items && items.filter((item) => item.show);
  return {
    ...content,
    videos: shown(content.videos),
    quotes: shown(content.quotes),
    formats: content.formats && { ...content.formats, items: shown(content.formats.items) },
  };
}
