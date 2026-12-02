import PhotoStage from './PhotoStage';
import { HERO_PHOTO } from '../content/photos';
import { CONTACT, HIGHLIGHTS } from '../content/resume';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Open to opportunities · Vancouver, BC
        </p>

        <h1 id="hero-title" className="hero__title">
          Eunjeong
          <br />
          <span className="hero__title-soft">(Jamie)</span> Yang
        </h1>

        <p className="hero__role">
          Full-Stack Developer <span className="accent">/</span> Java · React
        </p>

        <p className="hero__lede">
          I build web applications end to end — from Spring Boot APIs to React interfaces. 2.5 years
          shipping production services at a digital agency in Seoul, now based in Vancouver. Trained
          in photography, so I care about how things look as much as how they work.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#work">
            View work <span aria-hidden="true">→</span>
          </a>
          <a className="btn" href={`mailto:${CONTACT.email}`}>
            Email
          </a>
          {CONTACT.resume && (
            <a className="btn" href={CONTACT.resume} target="_blank" rel="noopener noreferrer">
              Résumé <span aria-hidden="true">↓</span>
            </a>
          )}
          <span className="hero__links">
            <a className="text-link" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </span>
        </div>
      </div>

      <figure className="hero__visual">
        <PhotoStage photo={HERO_PHOTO} />
      </figure>

      <dl className="hero__stats">
        {HIGHLIGHTS.map((item) => (
          <div key={item.label} className="hero__stat">
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
