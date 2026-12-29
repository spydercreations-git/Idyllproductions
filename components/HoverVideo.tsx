import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

/** Plays a video without sound over its picture, while `on` is true. Nothing is downloaded before that. */
const HoverVideo: React.FC<{ src: string; on: boolean }> = ({ src, on }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    let hls: Hls | undefined;
    // The short wait skips tiles the mouse only passes over
    const timer = setTimeout(() => {
      el.muted = true;
      if (/\.m3u8(\?|$)/.test(src) && Hls.isSupported()) {
        hls = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 8 });
        hls.loadSource(src);
        hls.attachMedia(el);
      } else {
        el.src = src;
      }
      el.play().catch(() => {});
    }, 120);
    return () => {
      clearTimeout(timer);
      hls?.destroy();
      el.pause();
      el.removeAttribute('src');
      el.load();
      setLive(false);
    };
  }, [on, src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setLive(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${live ? 'opacity-100' : 'opacity-0'}`}
    />
  );
};

export default HoverVideo;
