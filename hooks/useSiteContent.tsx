import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EMPTY_CONTENT, type SiteContent } from '../shared/content.mjs';
import { HERO_VIDEO, UGC_VIDEOS, getVideosForCategory } from '../constants/videoConfig';

interface State {
  content: SiteContent;
  /** False until we know whether the admin panel changed anything */
  ready: boolean;
}

const Context = createContext<State>({ content: EMPTY_CONTENT, ready: false });

/** Loads what was saved in the admin panel. If that fails or takes too long, the site shows its built-in content. */
export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<State>({ content: EMPTY_CONTENT, ready: false });

  useEffect(() => {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 4000);
    let gone = false;
    fetch('/api/content', { signal: stop.signal })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null)
      .then((saved) => {
        clearTimeout(timer);
        if (!gone) setState({ content: { ...EMPTY_CONTENT, ...saved }, ready: true });
      });
    return () => {
      gone = true;
      clearTimeout(timer);
      stop.abort();
    };
  }, []);

  return <Context.Provider value={state}>{children}</Context.Provider>;
};

export const useSiteContent = () => {
  const { content, ready } = useContext(Context);
  return useMemo(
    () => ({
      content,
      ready,
      /** Empty until ready, so the old intro never flashes before the new one */
      heroVideo: ready ? content.hero || HERO_VIDEO : '',
      ugcVideos: content.work.UGC ?? UGC_VIDEOS,
      workVideos: (category: string): string[] => content.work[category]?.map((item) => item.video) ?? getVideosForCategory(category),
    }),
    [content, ready]
  );
};
