import Section from './Section';

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="I look closely.">
      <div className="about__text">
        <p className="about__lead">
          I&apos;m a full-stack developer from Seoul, now living in Vancouver. I like owning a feature from the API to the
          last pixel.
        </p>
        <p>
          Before code, I studied photography. It taught me to look closely, frame what matters and edit out the rest — the
          same habits I bring to software. I&apos;ve just completed my Web Development coursework in Vancouver and I&apos;m looking for my next
          role on a product or web team.
        </p>
      </div>
    </Section>
  );
}
