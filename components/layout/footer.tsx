import { footer, links } from "@/lib/site-config";

export function Footer() {
  return (
    <footer id="contact" className="foot">
      <div className="wrap">
        <h2>
          <em>{footer.question}</em>
          <br />
          {footer.answer}
        </h2>
        <div className="actions">
          <a className="btn main mono" href={links.email}>
            {footer.emailLabel}
          </a>
          {footer.socials.map((social) => (
            <a key={social.label} className="btn mono" href={social.href}>
              {social.label}
            </a>
          ))}
        </div>
        <p className="mono">{footer.copyright}</p>
      </div>
    </footer>
  );
}
