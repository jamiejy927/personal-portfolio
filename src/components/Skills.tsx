import Section from './Section';
import { SKILLS } from '../content/resume';
import { TOOL_ICONS, type ToolIcon } from '../content/toolkitIcons';

function Icon({ icon }: { icon?: ToolIcon }) {
  if (!icon) return <span className="toolkit__icon" aria-hidden="true" />;
  return (
    <svg className={`toolkit__icon toolkit__icon--${icon.kind}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="What I work with">
      <dl className="toolkit">
        {SKILLS.map((skill) => (
          <div key={skill.group} className="toolkit__row">
            <dt className="toolkit__label">{skill.group}</dt>
            <dd className="toolkit__items">
              {skill.items.map((item) => (
                <span key={item} className="toolkit__item">
                  <Icon icon={TOOL_ICONS[item]} />
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
