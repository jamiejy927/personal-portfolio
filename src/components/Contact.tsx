import { useState } from 'react';
import Section from './Section';
import { CONTACT } from '../content/resume';

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT.email).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section id="contact" index="06" label="Contact" title="Get in touch.">
      <p className="section__intro">Open to full-stack developer roles in {CONTACT.location}.</p>

      <div className="contact__primary">
        <a className="contact__email" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email} <span aria-hidden="true">→</span>
        </a>
        <button type="button" className="contact__copy" onClick={copyEmail}>
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
        <span className="visually-hidden" aria-live="polite">
          {copied ? 'Email address copied to clipboard' : ''}
        </span>
      </div>

      <dl className="contact__list">
        <div className="contact__row">
          <dt>Phone</dt>
          <dd>
            <a className="text-link" href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>
              {CONTACT.phone}
            </a>
          </dd>
        </div>
        <div className="contact__row">
          <dt>LinkedIn</dt>
          <dd>
            <a className="text-link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              {stripProtocol(CONTACT.linkedin)} <span aria-hidden="true">↗</span>
            </a>
          </dd>
        </div>
        <div className="contact__row">
          <dt>GitHub</dt>
          <dd>
            <a className="text-link" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              {stripProtocol(CONTACT.github)} <span aria-hidden="true">↗</span>
            </a>
          </dd>
        </div>
        {CONTACT.resume && (
          <div className="contact__row">
            <dt>Résumé</dt>
            <dd>
              <a className="text-link" href={CONTACT.resume} target="_blank" rel="noopener noreferrer">
                Download PDF <span aria-hidden="true">↓</span>
              </a>
            </dd>
          </div>
        )}
      </dl>
    </Section>
  );
}
