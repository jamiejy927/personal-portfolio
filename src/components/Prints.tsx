import { useState } from 'react';
import { PRINTS } from '../content/photos';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Prints() {
  const [active, setActive] = useState(0);
  const photo = PRINTS[active];
  const go = (step: 1 | -1) => setActive((i) => (i + step + PRINTS.length) % PRINTS.length);

  return (
    <section className="prints" id="prints" aria-labelledby="prints-title">
      <p className="section__label">
        <span>—</span> Prints
      </p>

      <figure className="prints__frame">
        <button type="button" className="prints__stage" onClick={() => go(1)} aria-label="Next print">
          {PRINTS.map((p, i) => (
            <img
              key={p.src}
              src={p.src}
              alt={i === active ? p.alt : ''}
              aria-hidden={i !== active}
              className={`prints__img${i === active ? ' is-active' : ''}`}
              loading="lazy"
              decoding="async"
            />
          ))}
        </button>
      </figure>

      <div className="hideout__footer">
        <div>
          <h2 id="prints-title" className="hideout__title">
            Fig. {pad(active + 1)} — {photo.title}
          </h2>
          <p className="hideout__desc">{photo.meta}</p>
        </div>
        <div className="hero__controls">
          <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous print">
            ←
          </button>
          <span className="hideout__counter" aria-live="polite">
            {pad(active + 1)} / {pad(PRINTS.length)}
          </span>
          <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next print">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
