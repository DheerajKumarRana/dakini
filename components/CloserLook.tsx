import Image from "next/image";
import Link from "next/link";
import LoopVideo from "./LoopVideo";
import { formatPrice, getProduct } from "@/lib/store";

type Clip = { slug: string; technique: string; video?: string; tilt?: { src: string; width: number; height: number } };

/** Either a reel of the outfit, or a tall close-up photo that travels slowly. */
const CLIPS: Clip[] = [
  { slug: "scarlet-lace-set", technique: "Beaded by hand", video: "lace" },
  { slug: "taupe-beaded-fishtail-lehenga", technique: "Beaded lines", tilt: { src: "/images/photos/taupe-closeup.webp", width: 630, height: 1620 } },
  { slug: "butterfly-effect-set", technique: "Sequins and drapes", video: "butterfly" },
  { slug: "butter-gold-lehenga-set", technique: "Gold bootis", tilt: { src: "/images/photos/gold-closeup.webp", width: 760, height: 1695 } },
  { slug: "lime-maroon-sharara-set", technique: "Strings of beads", video: "sharara" },
];

export default function CloserLook() {
  return (
    <ul className="closer">
      {CLIPS.map((c) => {
        const p = getProduct(c.slug)!;
        return (
          <li key={p.slug} className="clip">
            <Link href={`/products/${p.slug}`} className="clip__frame" aria-label={`${p.title}, ${formatPrice(p.price)}`}>
              {c.video && <LoopVideo name={c.video} label={`${p.title} in motion`} />}
              {c.tilt && <Image {...c.tilt} alt={`${p.work}, seen up close`} quality={90} sizes="(max-width: 700px) 62vw, 260px" />}
              <span className="clip__label">
                <span className="clip__thumb">
                  <Image src={p.image} alt="" fill sizes="44px" />
                </span>
                <span>
                  <b>{c.technique}</b>
                  {p.title}
                </span>
              </span>
            </Link>
            <Link href={`/products/${p.slug}`} className="clip__buy" tabIndex={-1} aria-hidden="true">
              <span>See it</span>
              <span>{formatPrice(p.price)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
