"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { chatLink } from "@/lib/store";

type Look = {
  id: string;
  name: string;
  portrait: string;
  image: string;
  /** product page, when this outfit has one; otherwise the card opens a chat */
  href?: string;
  /** a real review from this customer; shown on the card once added */
  review?: { text: string; name: string };
};

const photo = (n: string) => `/images/photos/${n}.webp`;

// Names are the ones Dakini's own posts give.
const LOOKS: Look[] = [
  { id: "karishma", name: "Karishma Sharma", portrait: photo("look-karishma"), image: photo("look-karishma") },
  { id: "gold", name: "Butter Gold Set", portrait: photo("look-gold"), image: photo("gold"), href: "/products/butter-gold-lehenga-set" },
  { id: "devika", name: "Devika Arora", portrait: photo("look-devika"), image: photo("look-devika") },
  { id: "sharara", name: "Lime & Maroon Set", portrait: photo("look-sharara"), image: photo("sharara"), href: "/products/lime-maroon-sharara-set" },
  { id: "shweta", name: "Shweta, engagement", portrait: photo("look-shweta"), image: photo("look-shweta") },
  { id: "saanjh", name: "Saanjh Khurana", portrait: photo("look-butterfly"), image: photo("butterfly"), href: "/products/butterfly-effect-set" },
];

const N = LOOKS.length;
const EVERY = 2200; // ms between slides
const half = Math.floor(N / 2);
/** how far a photo sits from the middle one: ... -2, -1, 0, 1, 2 ... */
const offset = (k: number, i: number) => ((((k - i + half) % N) + N) % N) - half;

export default function CustomerLooks() {
  const [{ i, dir }, setState] = useState({ i: 0, dir: 0 });
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const go = (d: number) => setState((s) => ({ i: (s.i + d + N) % N, dir: d }));

  // Moves on by itself. Waits while someone is pointing at the middle photo, touching it, or using the keyboard here.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setState((s) => ({ i: (s.i + 1) % N, dir: 1 })), EVERY);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div className="looks" role="group" aria-roledescription="carousel" aria-label="People wearing Dakini"
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="looks__stage"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchCancel={() => setPaused(false)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(d) > 40) go(d < 0 ? 1 : -1);
          setPaused(false);
        }}
      >
        {LOOKS.map((p, k) => {
          const o = offset(k, i);
          // photos that wrap round to the other side should not fly across the stage
          const wrapped = dir > 0 ? o > N - 1 - half - dir : dir < 0 ? o < -half - dir : false;
          return (
            <figure key={p.id} className="look" data-o={o} style={wrapped ? { transition: "none" } : undefined} aria-hidden={o !== 0}
              onPointerEnter={(e) => o === 0 && e.pointerType === "mouse" && setPaused(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
            >
              <div className="look__photo">
                <Image src={p.portrait} alt={`${p.name} wearing Dakini`} fill quality={90} sizes="(max-width: 700px) 72vw, 440px" />
              </div>
              <figcaption className="look__card" inert={o !== 0}>
                <span className="look__thumb">
                  <Image src={p.image} alt="" fill sizes="44px" />
                </span>
                {p.review ? (
                  <span>
                    <q>{p.review.text}</q>
                    <small>{p.review.name}</small>
                  </span>
                ) : (
                  <span>
                    <strong>{p.name}</strong>
                    {p.href ? (
                      <Link href={p.href}>See this outfit</Link>
                    ) : (
                      <a href={chatLink(`Hi Dakini, I love the outfit ${p.name} is wearing on your website. Can you make one for me?`)} target="_blank" rel="noreferrer">
                        Ask about it
                      </a>
                    )}
                  </span>
                )}
              </figcaption>
              {o !== 0 && <button className="look__pick" tabIndex={-1} aria-label={`Show ${p.name}`} onClick={() => go(o)} />}
            </figure>
          );
        })}
      </div>
      <div className="looks__nav">
        <button aria-label="Previous look" onClick={() => go(-1)}>
          <Arrow flip />
        </button>
        <button aria-label="Next look" onClick={() => go(1)}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
