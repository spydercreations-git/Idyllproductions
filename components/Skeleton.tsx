import React, { useEffect, useRef, useState } from 'react';

// Loading placeholders. The animation lives in index.html (.idyll-skeleton).

/** Fills its positioned parent. Used on top of videos until the first frame is ready. */
export const SkeletonFill: React.FC = () => (
  <div className="idyll-skeleton idyll-skeleton-solid" aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 5 }} />
);

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Width to hold while loading, for images sized with w-auto */
  placeholderWidth?: number;
}

/** A normal <img> that shows the skeleton until it has loaded (or failed). */
export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  placeholderWidth,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef<HTMLImageElement>(null);
  const [done, setDone] = useState(false);

  // Cached or prerendered images can finish before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete) setDone(true);
  }, []);

  return (
    <img
      ref={ref}
      {...props}
      className={done ? className : `${className} idyll-skeleton`}
      style={done ? style : { ...style, minWidth: placeholderWidth, color: 'transparent' }}
      onLoad={() => setDone(true)}
      onError={() => setDone(true)}
    />
  );
};

/** Shown while a page's code is loading. */
export const PageSkeleton: React.FC = () => (
  <div className="min-h-screen px-4 sm:px-6 md:px-8 pt-32 md:pt-44 pb-16" role="status" aria-label="Loading page">
    <div className="max-w-6xl mx-auto">
      <div className="idyll-skeleton h-10 md:h-14 w-3/4 md:w-1/2 mx-auto rounded" />
      <div className="idyll-skeleton h-4 w-2/3 md:w-1/3 mx-auto mt-6 rounded" />
      <div className="idyll-skeleton h-4 w-1/2 md:w-1/4 mx-auto mt-3 rounded" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
        {[0, 1, 2].map((i) => (
          <div key={i} className="idyll-skeleton h-56 md:h-72 rounded" />
        ))}
      </div>
    </div>
  </div>
);
