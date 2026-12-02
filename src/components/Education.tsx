import Section from './Section';
import { Timeline } from './Experience';
import { EDUCATION } from '../content/resume';

export default function Education() {
  return (
    <Section id="education" index="05" label="Education" title="Education">
      <Timeline items={EDUCATION} />
    </Section>
  );
}
