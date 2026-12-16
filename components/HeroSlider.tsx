"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Each banner has a wide version (desktop, tablet) and a tall one (phones). The words are part of the artwork,
// so they are repeated in `label` for screen readers and search engines.
const BANNERS = [
  { id: "festive", label: "Dakini festive couture: luxury in every thread. Shop now", href: "/#most-loved" },
  { id: "grace", label: "Timeless grace: the Dakini embroidered lehenga set. Elegance in every thread", href: "/#most-loved" },
];

function Banner({ id, label, first }: { id: string; label: string; first: boolean }) {
  const common = { alt: label, sizes: "100vw", quality: 90, loading: "eager" as const, fetchPriority: first ? ("high" as const) : ("low" as const) };
  const wide = getImageProps({ ...common, src: `/banner/hero-${id}-wide.webp`, width: 3061, height: 1312 }).props;
  const phone = getImageProps({ ...common, src: `/banner/hero-${id}-phone.webp`, width: 1530, height: 2720 }).props;
  return (
    <picture>
      <source media="(max-width: 600px)" srcSet={phone.srcSet} sizes="100vw" width={1530} height={2720} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...wide} />
    </picture>
  );
}

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const go = (d: number) => setI((v) => (v + d + BANNERS.length) % BANNERS.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % BANNERS.length), 3000);
    return () => clearTimeout(t);
  }, [paused, i]);

  return (
    <section
      className="hero"
      // the banner fills the screen, so a resting mouse must not stop it; only keyboard focus does
      onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 50) go(d < 0 ? 1 : -1);
      }}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <h1 className="sr-only">Dakini Couture: lehengas, shararas and cocktail sets made to measure in Chhatarpur, New Delhi</h1>
      <div className="hero__slides">
        {BANNERS.map((b, k) => (
          <Link key={b.id} href={b.href} className={`hero__slide ${k === i ? "is-active" : ""}`} aria-hidden={k !== i} inert={k !== i}>
            <Banner id={b.id} label={b.label} first={k === 0} />
          </Link>
        ))}
      </div>
      <div className="hero__dots">
        {BANNERS.map((b, k) => (
          <button key={b.id} aria-current={k === i} aria-label={`Show banner ${k + 1} of ${BANNERS.length}`} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}
