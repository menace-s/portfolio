"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { projects, projectsIntro } from "@/lib/site-config";

/** Les dossiers sont empilés au même endroit : l’onglet choisi passe devant. */
export function Projects() {
  // order[0] est le dossier de devant
  const [order, setOrder] = useState(() => projects.map((project) => project.id));

  const bringToFront = (id: string) => setOrder((current) => [id, ...current.filter((other) => other !== id)]);

  return (
    <section id="projets">
      <div className="wrap">
        <h2 className="title">{projectsIntro.title}</h2>
        <p className="sub">{projectsIntro.text}</p>
      </div>

      <div className="deck">
        {projects.map((project, index) => {
          const depth = order.indexOf(project.id);
          const front = depth === 0;

          return (
            <article
              key={project.id}
              className={`folder f${index + 1}${front ? " front" : ""}`}
              style={
                {
                  "--x": `${index * 25}%`,
                  zIndex: projects.length - depth,
                  transform: `translateY(${-depth * 14}px) scaleX(${1 - depth * 0.018})`,
                } as CSSProperties
              }
            >
              <button type="button" className="tab mono" aria-pressed={front} onClick={() => bringToFront(project.id)}>
                {project.tab}
              </button>
              <div className="in">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <dl>
                    {project.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="mono">{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {project.shots && (
                  <div className="shots">
                    <Image className="pc" {...project.shots.wide} alt={project.shots.wide.alt} sizes="(min-width: 1000px) 560px, 90vw" />
                    <Image className="tel" {...project.shots.tall} alt={project.shots.tall.alt} sizes="(min-width: 1000px) 170px, 26vw" />
                  </div>
                )}

                {project.specs && (
                  <div className="files">
                    <p className="mono">{projectsIntro.specsTitle}</p>
                    <ul>
                      {project.specs.map((spec) => (
                        <li key={spec.file}>
                          <span translate="no">{spec.file}</span>
                          <span>{spec.scope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
