import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ClickVideo from './ClickVideo';
import { posterFor } from '../shared/content.mjs';
import { SAMPLE_VIDEOS, type VideoItem as Item } from '../constants/defaultContent';
import { useSiteContent } from '../hooks/useSiteContent';

/** Real videos come from the admin panel. Until there is one, only localhost shows the samples. */
export const useClientVideos = (): Item[] => {
  const { content } = useSiteContent();
  return content.videos ?? ((import.meta as any).env.DEV ? SAMPLE_VIDEOS : []);
};

const VideoItem: React.FC<{ video: Item; playing: boolean; onPlay: () => void; onEnd: () => void }> = ({ video, playing, onPlay, onEnd }) => {
  return (
    <figure className="snap-start shrink-0">
      <div
        // Every video is equally tall. On phones a wide one follows the screen width instead, so it never gets cut off.
        className={`relative overflow-hidden rounded-[4px] bg-black ${
          video.shape === '9:16' ? 'h-[380px] aspect-[9/16]' : 'w-[86vw] md:w-auto md:h-[380px] aspect-video'
        }`}
      >
        <ClickVideo
          src={video.video}
          poster={video.poster || posterFor(video.video)}
          label={`Play video from ${video.name}`}
          focus={video.focus}
          playing={playing}
          onPlay={onPlay}
          onEnd={onEnd}
        >
          {(video.logo || video.company) && (
            <span className="absolute left-4 top-4 max-w-[calc(100%-32px)] h-9 px-3 rounded-[4px] bg-white text-black text-base font-medium flex items-center">
              {video.logo ? <img src={video.logo} alt={video.company} className="h-5 w-auto max-w-full" /> : <span className="truncate">{video.company}</span>}
            </span>
          )}
        </ClickVideo>
      </div>
      {/* w-0 min-w-full: the text wraps to the video's width instead of stretching it. The same room for each quote keeps the names in one line. */}
      <figcaption className="mt-4 w-0 min-w-full">
        {video.quote && <p className="text-base leading-snug text-slate-600 min-h-[44px]">“{video.quote.replace(/^["“”]+|["“”]+$/g, '')}”</p>}
        <p className="mt-3 text-lg font-medium text-slate-900">{video.name}</p>
        <p className="text-base leading-snug text-slate-500">
          {video.role}
          {video.role && video.company && ', '}
          {video.url && video.company ? (
            <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-slate-900 hover:text-[#FF8156] transition-colors">{video.company}</a>
          ) : (
            <span className="text-slate-900">{video.company}</span>
          )}
        </p>
      </figcaption>
    </figure>
  );
};

/** Tall and wide client videos in one row of equal height. Swipe or use the arrows when they don't all fit. */
const ClientVideos: React.FC = () => {
  const videos = useClientVideos();
  const row = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<string | null>(null); // one at a time
  const [more, setMore] = useState({ left: false, right: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () =>
      setMore({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [videos.length]);

  if (!videos.length) return null;
  const move = (direction: number) => row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.7, behavior: 'smooth' });
  const arrow =
    'w-12 h-12 rounded-[4px] border border-slate-300 text-slate-900 flex items-center justify-center hover:border-slate-900 transition-colors disabled:opacity-30 disabled:hover:border-slate-300';

  return (
    <div className="mb-14 md:mb-20 font-inter">
      <div ref={row} className="flex items-start max-md:items-end [justify-content:safe_center] gap-4 overflow-x-auto snap-x scrollbar-hide -mx-4 px-4 scroll-px-4 sm:mx-0 sm:px-0 sm:scroll-px-0">
        {videos.map((video) => (
          <VideoItem key={video.id} video={video} playing={playing === video.id} onPlay={() => setPlaying(video.id)} onEnd={() => setPlaying(null)} />
        ))}
      </div>
      {(more.left || more.right) && (
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" aria-label="Previous videos" disabled={!more.left} onClick={() => move(-1)} className={arrow}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button type="button" aria-label="More videos" disabled={!more.right} onClick={() => move(1)} className={arrow}>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ClientVideos;
