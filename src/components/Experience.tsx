import Section from './Section';
import { EXPERIENCE, type ExperienceItem } from '../content/resume';

export function Timeline({ items }: { items: ExperienceItem[] }) {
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
            {item.projects && item.projects.length > 0 && (
              <>
                <p className="card__label timeline__projects-label">Client projects</p>
                <ul className="timeline__projects">
                  {item.projects.map((project) => (
                    <li key={project.title}>
                      <details className="project-row">
                        <summary>
                          <span className="project-row__title">{project.title}</span>
                          <span className="project-row__meta">{project.context}</span>
                        </summary>
                        <div className="project-row__body">
                          <p className="project-row__summary">{project.summary}</p>
                          <ul className="card__points">
                            {project.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                          <ul className="tags" aria-label="Technologies">
                            {project.stack.map((tech) => (
                              <li key={tech}>{tech}</li>
                            ))}
                          </ul>
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Experience">
      <Timeline items={EXPERIENCE} />
    </Section>
  );
}
