import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppContent } from './App';

export { PAGE_SEO_MAP, NOT_FOUND_SEO, SITE_URL } from './constants/seoConfig';

// Waits for the lazy-loaded pages, so the saved HTML holds the real page text and not the loading skeleton
export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>,
      {
        progressiveChunkSize: Number.POSITIVE_INFINITY, // keep each page in one piece
        onAllReady: () => pipe(sink),
        onShellError: reject,
        onError: reject,
      }
    );
  });
}
