import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}

export default function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <p className="section__label">
        <span>{index}</span> {label}
      </p>
      <div className="section__body">
        <h2 id={`${id}-title`} className="section__title">
          <span className="section__title-inner">{title}</span>
        </h2>
        {children}
      </div>
    </section>
  );
}
