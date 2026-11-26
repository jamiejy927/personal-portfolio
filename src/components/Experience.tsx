import Section from './Section';
import { EDUCATION, EXPERIENCE, type ExperienceItem } from '../content/resume';

function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.org + item.period} className="timeline__item">
          <p className="timeline__period">{item.period}</p>
          <div>
            <h3 className="timeline__role">
              {item.role} <span className="timeline__org">· {item.org}</span>
            </h3>
            <p className="timeline__place">{item.place}</p>
            {item.summary && <p className="timeline__summary">{item.summary}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Experience & education">
      <Timeline items={EXPERIENCE} />
      <h3 className="subhead">Education</h3>
      <Timeline items={EDUCATION} />
    </Section>
  );
}
