import { Highlight } from "@/components/motion/highlight";
import { about } from "@/lib/site-config";

export function About() {
  const [first, second] = about.title;

  return (
    <section id="apropos" className="wrap about">
      <h2>
        {first}
        <br />
        {second}
      </h2>
      <div>
        <p>
          {about.before}
          <Highlight>{about.highlight}</Highlight>
          {about.after}
        </p>
        <dl className="skills">
          {about.skills.map((skill) => (
            <div key={skill.label}>
              <dt className="mono">{skill.label}</dt>
              <dd>{skill.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
