import React, { useEffect, useRef, useState } from 'react';
import { instagramEmbed } from '../shared/content.mjs';

/** Instagram's own player, so the creator's name and link stay on the video. It plays from Instagram, nothing is copied to our site. */
const InstagramReel: React.FC<{ url: string; name: string }> = ({ url, name }) => {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);

  // The player tells the page how tall it is
  useEffect(() => {
    const listen = (e: MessageEvent) => {
      if (e.origin !== 'https://www.instagram.com' || e.source !== ref.current?.contentWindow) return;
      try {
        const { type, details } = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (type === 'MEASURE' && details.height > 0) setHeight(Math.min(1400, Math.ceil(details.height)));
      } catch { /* not a message about the size */ }
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, []);

  return (
    <iframe
      ref={ref}
      src={instagramEmbed(url)}
      title={`${name}, video on Instagram`}
      loading="lazy"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      className={`block w-full border border-slate-200 rounded-[4px] bg-white ${height ? '' : 'aspect-[9/16]'}`}
      style={height ? { height } : undefined}
    />
  );
};

export default InstagramReel;
