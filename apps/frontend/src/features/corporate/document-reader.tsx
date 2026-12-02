'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { CompanyDocument } from './company-documents';
import d from './documents.module.css';

export function DocumentReader({ document }: { document: CompanyDocument }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const page = document.pages[index];
  useEffect(() => {
    function readPageLink() {
      const match = /^#page-(\d+)$/.exec(window.location.hash);
      const number = match ? Number(match[1]) : 1;
      setIndex(number >= 1 && number <= document.pages.length ? number - 1 : 0);
      setZoomed(false);
      viewport.current?.scrollTo(0, 0);
    }
    readPageLink();
    window.addEventListener('hashchange', readPageLink);
    return () => window.removeEventListener('hashchange', readPageLink);
  }, [document.pages.length]);
  function turn(next: number) {
    setIndex(next);
    window.history.replaceState(window.history.state, '', '#page-' + (next + 1));
    setZoomed(false);
    viewport.current?.scrollTo(0, 0);
  }
  return (
    <section className={d.reader} aria-label={document.title + ' viewer'}>
      <div className={d.toolbar}>
        {document.pages.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous page"
              disabled={index === 0}
              onClick={() => turn(index - 1)}
            >
              <ChevronLeft />
            </button>
            <select
              aria-label="Choose a brochure page"
              value={index}
              onChange={(e) => turn(Number(e.target.value))}
            >
              {document.pages.map((p, i) => (
                <option key={p.image} value={i}>
                  {i + 1}. {p.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              aria-label="Next page"
              disabled={index === document.pages.length - 1}
              onClick={() => turn(index + 1)}
            >
              <ChevronRight />
            </button>
          </>
        )}
        <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut /> : <ZoomIn />} {zoomed ? 'Fit page' : 'Enlarge'}
        </button>
      </div>
      <p className={d.caption} aria-live="polite">
        Page {index + 1} of {document.pages.length} · {page.title}
      </p>
      <div
        ref={viewport}
        className={d.sheet}
        data-zoomed={zoomed}
        tabIndex={zoomed ? 0 : undefined}
        role="region"
        aria-label="Document scan"
      >
        <Image
          unoptimized
          src={page.image}
          width={1488}
          height={2105}
          alt={page.title + ' — ' + page.summary}
        />
      </div>
      <p className={d.summary}>{page.summary}</p>
    </section>
  );
}
