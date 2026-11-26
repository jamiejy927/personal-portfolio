import { useEffect } from 'react';
import { prefersReducedMotion } from './canvas';

const TARGETS = [
  '.section__title',
  '.section__intro',
  '.subhead',
  '.contact__email',
  '.cards > *',
  '.timeline > *',
  '.toolkit > *',
  '.contact__list > *',
  '.about__text > *',
].join(',');

export function useScrollReveal() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    for (const el of elements) {
      el.classList.add('will-reveal');
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of elements) el.classList.remove('will-reveal', 'is-in');
    };
  }, []);
}
