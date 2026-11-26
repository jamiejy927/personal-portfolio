import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { HIDEOUT, type BookPage } from '../content/hideout';
import { prefersReducedMotion } from '../lib/canvas';

const { spreads } = HIDEOUT;

function pageStyle(page: BookPage | null): CSSProperties | undefined {
  if (!page) return undefined;
  return {
    backgroundImage: `url(${page.src})`,
    backgroundSize: page.part === 'full' ? 'cover' : '200% 100%',
    backgroundPosition: page.part === 'left' ? 'left center' : page.part === 'right' ? 'right center' : 'center',
  };
}

function Page({ page, side }: { page: BookPage | null; side: 'left' | 'right' }) {
  return <div className={`book__page book__page--${side}${page ? '' : ' is-empty'}`} style={pageStyle(page)} />;
}

interface Flip {
  dir: 1 | -1;
  to: number;
}

export default function Hideout() {
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const [rewinding, setRewinding] = useState(false);
  const swipeStart = useRef<number | null>(null);

  const isLast = index === spreads.length - 1;

  const go = (dir: 1 | -1) => {
    if (flip) return;
    if (dir === 1 && isLast) {
      if (prefersReducedMotion()) setIndex(0);
      else {
        setRewinding(true);
        setFlip({ dir: -1, to: index - 1 });
      }
      return;
    }
    const to = index + dir;
    if (to < 0 || to >= spreads.length) return;
    if (prefersReducedMotion()) setIndex(to);
    else setFlip({ dir, to });
  };

  const finishFlip = () => {
    if (!flip) return;
    setIndex(flip.to);
    if (rewinding && flip.to > 0) {
      setFlip({ dir: -1, to: flip.to - 1 });
    } else {
      setFlip(null);
      setRewinding(false);
    }
  };

  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const spread = spreads[i];
      [spread?.left, spread?.right].forEach((page) => {
        if (page) new Image().src = page.src;
      });
    });
  }, [index]);

  const current = spreads[index];
  const target = flip ? spreads[flip.to] : null;

  const baseLeft = flip?.dir === -1 && target ? target.left : current.left;
  const baseRight = flip?.dir === 1 && target ? target.right : current.right;
  const leafFront = flip ? (flip.dir === 1 ? current.right : current.left) : null;
  const leafBack = flip && target ? (flip.dir === 1 ? target.left : target.right) : null;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const shown = flip ? spreads[flip.to] : current;

  return (
    <section className="hideout" id="hideout" aria-labelledby="hideout-title">
      <p className="section__label">
        <span>—</span> Outside of code · Photo book
      </p>

      <div className="hideout__stage">
        <div
          className={`book${index === 0 && !flip ? ' is-closed' : ''}`}
          role="region"
          aria-roledescription="photo book"
          aria-label={`${HIDEOUT.title}, ${shown.label}. Use the arrow keys to turn pages.`}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <span className="hideout__word hideout__word--top" aria-hidden="true">
            HIDE
          </span>
          <span className="hideout__word hideout__word--bottom" aria-hidden="true">
            OUT
          </span>
          <div className={`book__spread${index === 0 && !flip ? ' is-cover' : ''}`}>
            <button
              type="button"
              className="book__hit book__hit--left"
              onClick={() => go(-1)}
              disabled={index === 0}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Page page={baseLeft} side="left" />
            </button>
            <button
              type="button"
              className="book__hit book__hit--right"
              onClick={() => go(1)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Page page={baseRight} side="right" />
            </button>

            {flip && (
              <div
                key={flip.to}
                className={`book__leaf book__leaf--${flip.dir === 1 ? 'next' : 'prev'}${rewinding ? ' is-fast' : ''}`}
                onAnimationEnd={finishFlip}
              >
                <div className="book__face book__face--front" style={pageStyle(leafFront)} />
                <div className="book__face book__face--back" style={pageStyle(leafBack)} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hideout__footer">
        <div>
          <h2 id="hideout-title" className="hideout__title">
            {HIDEOUT.title}
          </h2>
          <p className="hideout__desc">{HIDEOUT.description}</p>
        </div>
        <div className="hero__controls">
          <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous spread">
            ←
          </button>
          <span className="hideout__counter" aria-live="polite">
            {shown.label}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => go(1)}
            aria-label={isLast ? 'Back to the cover' : 'Next spread'}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
