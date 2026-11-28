import React, { forwardRef, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import HTMLFlipBook from 'react-pageflip';

const PDF_PAGE_COUNT = 26;
const pages = Array.from({ length: PDF_PAGE_COUNT }, (_, index) =>
  `/assets/book-pages/page-${String(index + 1).padStart(3, '0')}.webp`
);

const Page = forwardRef(function Page({ src, number, cover = false, back = false }, ref) {
  return (
    <div className={`flip-page${cover ? ' flip-page-cover' : ''}${back ? ' flip-page-back' : ''}`}
      data-density={cover || back ? 'hard' : 'soft'} ref={ref}>
      {back ? (
        <div className="back-cover-art" role="img" aria-label="The Art of Being illustrated back cover" />
      ) : (
        <img src={src} alt={cover ? 'The Art of Being front cover' : `The Art of Being PDF page ${number}`}
          loading={number > 2 ? 'lazy' : 'eager'} draggable="false" />
      )}
    </div>
  );
});

const bookPages = [
  <Page src="/assets/book-paperback.jpg" cover key="cover" />,
  ...pages.map((src, index) => <Page src={src} number={index + 1} key={src} />),
  <Page back key="back" />
];

function BookPreview() {
  const book = useRef(null);
  const [current, setCurrent] = useState(0);
  const [orientation, setOrientation] = useState('landscape');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = PDF_PAGE_COUNT + 2;

  function turn(direction) {
    const api = book.current?.pageFlip?.() ?? book.current?.getPageFlip?.();
    if (!api) return;
    if (direction === 'next') api.flipNext();
    else api.flipPrev();
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowRight') { event.preventDefault(); turn('next'); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); turn('prev'); }
  }

  const pageLabel = current === 0 ? 'Front cover' : current > PDF_PAGE_COUNT ? 'Back cover' :
    orientation === 'landscape' && current < PDF_PAGE_COUNT
      ? `Pages ${current}–${current + 1} of ${PDF_PAGE_COUNT}`
      : `Page ${current} of ${PDF_PAGE_COUNT}`;

  return (
    <div className={`flipbook-ui${current === 0 ? ' is-front-cover' : ''}${current === total - 1 ? ' is-back-cover' : ''}`} onKeyDown={onKeyDown}>
      <div className="flipbook-stage" tabIndex="0" aria-label="Book preview. Use left and right arrow keys to turn pages.">
        <HTMLFlipBook
          ref={book}
          width={420} height={630}
          size="stretch" minWidth={260} maxWidth={420} minHeight={390} maxHeight={630}
          drawShadow={true} maxShadowOpacity={0.35}
          flippingTime={reducedMotion ? 180 : 850}
          showCover={true} usePortrait={true} mobileScrollSupport={true}
          onFlip={(event) => { setCurrent(event.data); setOrientation(event.object.getOrientation()); }}
          onChangeOrientation={(event) => setOrientation(event.data)}
          className="book-pages"
        >
          {bookPages}
        </HTMLFlipBook>
      </div>
      <div className="flipbook-controls">
        <button type="button" onClick={() => turn('prev')} disabled={current === 0} aria-label="Previous page">← <span>Previous</span></button>
        <span className="flipbook-count" role="status" aria-live="polite">{pageLabel}</span>
        <button type="button" onClick={() => turn('next')} disabled={current >= total - 1} aria-label="Next page"><span>Next</span> →</button>
      </div>
      <div className="flipbook-bottom"><p>Drag a page corner or use the arrows to turn pages.</p><a href="/assets/the-art-of-being-preview.pdf" target="_blank" rel="noopener noreferrer">Open the original PDF <span aria-hidden="true">↗</span></a></div>
    </div>
  );
}

const mount = document.getElementById('flipbook-root');
if (mount) createRoot(mount).render(<BookPreview />);
