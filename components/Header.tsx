"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CHAT, STORE, chatLink, known } from "@/lib/store";
import { ArrowIcon, BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";

const P = {
  red: "/products/red-bandhani-lehenga",
  taupe: "/products/taupe-beaded-fishtail-lehenga",
  gold: "/products/butter-gold-lehenga-set",
  champagne: "/products/champagne-scalloped-lehenga",
  sharara: "/products/lime-maroon-sharara-set",
  butterfly: "/products/butterfly-effect-set",
  lace: "/products/scarlet-lace-set",
};

type Col = { title: string; links: { label: string; href: string }[] };
type Feature = { label: string; note: string; image: string; href: string; pos?: string };
type NavItem = { label: string; href: string; cta?: string; cols?: Col[]; features?: Feature[] };

const l = (href: string, ...labels: string[]) => labels.map((label) => ({ label, href }));

// Demo menu: categories are placeholders until the store's real catalogue is added.
const NAV: NavItem[] = [
  {
    label: "Lehengas",
    href: P.red,
    cols: [
      { title: "By Occasion", links: [...l(P.red, "Bridal", "Mehendi"), ...l(P.gold, "Haldi"), ...l(P.taupe, "Sangeet & Cocktail"), ...l(P.champagne, "Engagement")] },
      { title: "By Work", links: [...l(P.red, "Bandhani"), ...l(P.taupe, "Beadwork"), ...l(P.champagne, "Sequins", "Scalloped Edges"), ...l(P.gold, "Gold Bootis")] },
      { title: "By Colour", links: [...l(P.red, "Reds"), ...l(P.gold, "Golds & Ivory"), ...l(P.champagne, "Champagne"), ...l(P.taupe, "Taupe")] },
    ],
    features: [
      { label: "Bandhani", note: "See the lehenga", image: "/images/photos/red.webp", href: P.red, pos: "50% 20%" },
      { label: "Fishtail", note: "See the lehenga", image: "/images/photos/taupe.webp", href: P.taupe, pos: "50% 30%" },
    ],
  },
  {
    label: "Shararas",
    href: P.sharara,
    cols: [
      { title: "By Style", links: l(P.sharara, "Sharara Sets", "Corset Tops", "With Dupatta") },
      { title: "By Occasion", links: l(P.sharara, "Mehendi", "Festive", "Family Functions") },
    ],
    features: [{ label: "Lime & Maroon", note: "See the set", image: "/images/photos/look-sharara.webp", href: P.sharara, pos: "50% 20%" }],
  },
  {
    label: "Cocktail",
    cta: "View cocktail sets",
    href: P.butterfly,
    cols: [
      { title: "By Style", links: [...l(P.butterfly, "Corset Sets", "Fishtail Skirts"), ...l(P.lace, "Lace Sets", "Draped Skirts")] },
      { title: "By Occasion", links: [...l(P.butterfly, "Cocktail Night", "Reception"), ...l(P.lace, "Sangeet", "Parties")] },
    ],
    features: [
      { label: "Butterfly Effect", note: "See the set", image: "/images/photos/butterfly.webp", href: P.butterfly, pos: "50% 80%" },
      { label: "Scarlet Lace", note: "See the set", image: "/images/photos/lace.webp", href: P.lace, pos: "50% 20%" },
    ],
  },
  {
    label: "Made to Measure",
    cta: "Book a fitting",
    href: "/#visit",
    cols: [
      { title: "Custom Orders", links: l("/#visit", "Book a Fitting", "Custom Bridal", "Bring Your Design", "Alterations") },
      { title: "Help", links: l("/#how-it-works", "How It Works", "Stitching Timelines", "Size Guide") },
    ],
    features: [{ label: "Designed with you", note: "Book a fitting", image: "/images/photos/gold.webp", href: "/#visit", pos: "50% 20%" }],
  },
  { label: "Our Story", href: "/#story" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <button className="header__burger icon-btn" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
          <nav className="mnav" aria-label="Main">
            <ul className="mnav__list">
              {NAV.map((n) => (
                <li key={n.label} className={`mnav__item ${n.cols ? "has-menu" : ""}`}>
                  <Link href={n.href} className="mnav__link">
                    {n.label}
                    {n.cols && (
                      <svg className="mnav__caret" viewBox="0 0 12 12" width="9" height="9" aria-hidden="true">
                        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </Link>
                  {n.cols && (
                    <div className="mega">
                      <div className="mega__inner">
                        <div className="mega__left">
                        <div className="mega__cols">
                          {n.cols.map((c) => (
                            <div key={c.title} className="mega__col">
                              <p className="mega__title">{c.title}</p>
                              <ul>
                                {c.links.map((x) => (
                                  <li key={x.label}>
                                    <Link href={x.href}>{x.label}</Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                          <Link href={n.href} className="mega__all">
                            {n.cta ?? `View all ${n.label.toLowerCase()}`}
                            <ArrowIcon size={15} />
                          </Link>
                        </div>
                        <div className="mega__features">
                          {n.features?.map((f) => (
                            <Link key={f.label} href={f.href} className="mega__card">
                              <span className="mega__img">
                                <Image src={f.image} alt="" fill sizes="220px" style={{ objectPosition: f.pos }} />
                              </span>
                              <span className="mega__card-label">{f.label}</span>
                              <span className="mega__card-note">{f.note}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Link href="/" className="header__logo" aria-label="Dakini home">
          <Logo tone="wine" size="md" />
        </Link>
        <div className="header__icons">
          <button className="icon-btn" aria-label="Search">
            <SearchIcon />
          </button>
          <button className="icon-btn icon-btn--hide-sm" aria-label="Account">
            <UserIcon />
          </button>
          <button className="icon-btn header__bag" aria-label="Bag, 0 items">
            <BagIcon />
            <span className="header__count">0</span>
          </button>
        </div>
      </div>
    </header>
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-label="Menu" aria-hidden={!open}>
        <div className="drawer__head">
          <Logo tone="wine" size="sm" />
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <nav className="drawer__nav">
          {NAV.map((n) =>
            n.cols ? (
              <details key={n.label} className="drawer__group">
                <summary>{n.label}</summary>
                <div className="drawer__panel">
                  {n.features?.[0] && (
                    <Link href={n.features[0].href} className="drawer__feature" onClick={() => setOpen(false)}>
                      <span className="mega__img">
                        <Image src={n.features[0].image} alt="" fill sizes="300px" style={{ objectPosition: n.features[0].pos }} />
                      </span>
                      <span>{n.features[0].label} →</span>
                    </Link>
                  )}
                  {n.cols.map((c) => (
                    <div key={c.title} className="drawer__col">
                      <p>{c.title}</p>
                      {c.links.map((x) => (
                        <Link key={x.label} href={x.href} onClick={() => setOpen(false)}>
                          {x.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="drawer__link">
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="drawer__foot">
          {known(STORE.phoneTel) && <a href={`tel:${STORE.phoneTel}`}>Call {STORE.phoneDisplay}</a>}
          <a href={chatLink("Hi Dakini, I'd like to know more about your collection.")} target="_blank" rel="noreferrer">
            Chat on {CHAT}
          </a>
          <p>{STORE.area}</p>
        </div>
      </aside>
    </>
  );
}
