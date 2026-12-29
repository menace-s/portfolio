import Image from "next/image";
import { HeroMotion } from "@/components/motion/hero-motion";
import { hero, siteConfig } from "@/lib/site-config";

export function Hero() {
  const [first, second] = hero.title;

  return (
    <section className="wrap hero">
      <div>
        <p className="mono who">{hero.who}</p>
        <h1>
          <span>
            <i>{first}</i>
          </span>{" "}
          <span className="hl">
            <i>{second}</i>
          </span>
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions">
          <a className="btn main mono" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className="btn mono" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>

      <figure className="polaroid">
        <span className="clip" aria-hidden="true" />
        <Image
          src={hero.photo.src}
          alt={`Portrait de ${siteConfig.name}`}
          width={977}
          height={1067}
          sizes="(min-width: 1000px) 380px, 300px"
          loading="eager"
          fetchPriority="high"
        />
        <figcaption className="mono">{hero.photo.caption}</figcaption>
      </figure>
      <HeroMotion />
    </section>
  );
}
