import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** The homepage, /work and the categories are one page that only scrolls, so nothing should move between them */
const pageOf = (path: string) => (path === '/' || path === '/work' || path.startsWith('/category/') ? 'home' : path);

/**
 * New pages rise in softly. Sits inside the same Suspense as the pages, so it starts
 * once the new page is really there and not while its code is still loading.
 */
const PageTransition: React.FC<{ target: React.RefObject<HTMLElement | null> }> = ({ target }) => {
  const page = pageOf(useLocation().pathname);
  const shown = useRef('');

  useLayoutEffect(() => {
    const before = shown.current;
    shown.current = page;
    // Nothing on the first visit, so the site itself opens without a delay
    if (!before || before === page || page.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Nothing is left on the element afterwards, or the fixed bars inside the pages would lose their place
    target.current?.animate(
      [
        { opacity: 0, transform: 'translateY(28px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }, [page, target]);

  return null;
};

export default PageTransition;
