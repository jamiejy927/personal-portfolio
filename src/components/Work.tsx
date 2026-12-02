import Section from './Section';
import { PERSONAL_PROJECTS, TEAM_PROJECTS, type Project } from '../content/resume';

const pad = (n: number) => String(n).padStart(2, '0');

function ProjectCard({ project, number, compact = false }: { project: Project; number: number; compact?: boolean }) {
  return (
    <article className={compact ? 'card card--compact' : 'card'}>
      {project.cover ? (
        <div className="card__cover card__cover--shot" aria-hidden="true">
          <img src={project.cover} alt="" loading="lazy" decoding="async" />
          <span className="card__chip">{project.domain}</span>
          <span className="card__chip card__chip--num">{pad(number)}</span>
        </div>
      ) : (
        <div className={`card__band tone-${project.tone}`} aria-hidden="true">
          <span>{project.domain}</span>
          <span>{pad(number)}</span>
        </div>
      )}

      <div className="card__body">
        <h3 className="card__title">{project.title}</h3>
        <p className="card__kind">
          {project.kind} <span className="card__context">{compact ? project.context : `· ${project.context}`}</span>
        </p>
        <p className="card__summary">{project.summary}</p>

        {project.points.length > 0 &&
          (compact ? (
            <details className="card__details">
              <summary className="card__label">What I did</summary>
              <ul className="card__points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ) : (
            <>
              <p className="card__label">What I did</p>
              <ul className="card__points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </>
          ))}

        {project.stack.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}

        {project.links && (
          <p className="card__links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <Section id="work" index="03" label="Projects" title="Projects">
      <h3 className="subhead">Team projects · Web Development diploma</h3>
      <p className="section__intro section__intro--small">Full-stack apps built in teams with Git flow, pull requests and code review. Each one is live.</p>
      <div className="cards cards--three">
        {TEAM_PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} number={i + 1} compact />
        ))}
      </div>

      <h3 className="subhead">Personal project</h3>
      <div className="cards cards--three">
        {PERSONAL_PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} number={i + 1} compact />
        ))}
      </div>
    </Section>
  );
}
