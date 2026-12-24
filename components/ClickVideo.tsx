import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { Play } from 'lucide-react';

interface Props {
  src: string;
  poster?: string;
  label: string;
  focus?: string;
  playing: boolean;
  onPlay: () => void;
  onEnd: () => void;
  /** Shown on the still picture only */
  children?: React.ReactNode;
}

/** A still picture that becomes a playing video, with sound. Fills its parent. The video downloads only after a click. */
const ClickVideo: React.FC<Props> = ({ src, poster, label, focus, playing, onPlay, onEnd, children }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!playing || !el) return;
    let hls: Hls | undefined;
    if (/\.m3u8(\?|$)/.test(src) && Hls.isSupported()) {
      hls = new Hls({ capLevelToPlayerSize: true });
      hls.loadSource(src);
      hls.attachMedia(el);
    } else {
      el.src = src;
    }
    el.play().catch(() => {});
    el.focus({ preventScroll: true });
    return () => {
      hls?.destroy();
      el.pause();
    };
  }, [playing, src]);

  const fit = { objectPosition: focus || undefined };
  if (playing) return <video ref={ref} poster={poster} controls playsInline onEnded={onEnd} className="absolute inset-0 w-full h-full object-cover" style={fit} />;
  return (
    <button type="button" onClick={onPlay} aria-label={label} className="group/play absolute inset-0 w-full h-full">
      {poster && <img src={poster} alt="" loading="lazy" className="w-full h-full object-cover" style={fit} />}
      {children}
      <span className="absolute left-4 bottom-4 w-12 h-12 rounded-[4px] bg-white text-black flex items-center justify-center group-hover/play:bg-[#FF8156] group-hover/play:text-white transition-colors">
        <Play className="w-5 h-5 fill-current" />
      </span>
    </button>
  );
};

export default ClickVideo;
