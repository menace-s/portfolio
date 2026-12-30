"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { links, navItems, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // ferme la fenêtre, puis fait défiler en douceur jusqu'à la section
  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    menu.current?.close();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    window.history.pushState(null, "", href);
  };

  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="brand mono" href="#contenu" aria-label={siteConfig.name}>
            <span className="logo" aria-hidden="true" />
            <span translate="no">{siteConfig.name}</span>
          </a>

          <nav className="mono" aria-label="Sections">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="bar-end">
            <a className="btn mono" href={links.cv} download aria-label="Télécharger le CV">
              CV
            </a>
            <button
              type="button"
              className="burger"
              aria-label="Ouvrir le menu"
              aria-haspopup="dialog"
              onClick={() => {
                menu.current?.showModal();
                // sinon la croix reçoit le focus et s’affiche entourée, comme si elle était active
                card.current?.focus();
              }}
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* <dialog> natif : focus retenu dans la fenêtre et fermeture avec Échap.
          Un clic sur le fond flouté vise le dialog lui-même, pas son contenu. */}
      <dialog
        ref={menu}
        className="menu"
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && menu.current?.close()}
      >
        <div className="menu-card" ref={card} tabIndex={-1}>
          <div className="menu-head">
            <span className="mono">Menu</span>
            <button type="button" className="menu-close" aria-label="Fermer le menu" onClick={() => menu.current?.close()}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Sections">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => goTo(event, item.href)}>
                {item.label}
                <ArrowRight aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
