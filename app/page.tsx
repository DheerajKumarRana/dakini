import Image from "next/image";
import Link from "next/link";
import CloserLook from "@/components/CloserLook";
import CustomerLooks from "@/components/CustomerLooks";
import HeroSlider from "@/components/HeroSlider";
import LoopVideo from "@/components/LoopVideo";
import MeasuringTape from "@/components/MeasuringTape";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { DressFormIcon, NeedleIcon, ReviewIcon, TapeIcon, TruckIcon } from "@/components/Icons";
import { CHAT, INSTAGRAM, PRODUCTS, STORE, chatLink, known } from "@/lib/store";

const FACTS = [
  { icon: TapeIcon, title: "Stitched to your measurements", text: "Not a size chart" },
  { icon: DressFormIcon, title: "Trial fitting included", text: "With alterations, at the atelier" },
  { icon: TruckIcon, title: "Ships across India", text: "Once your outfit is final" },
  STORE.rating
    ? { icon: ReviewIcon, title: `${STORE.rating.stars} on Google`, text: `From ${STORE.rating.count} reviews` }
    : { icon: NeedleIcon, title: "One-of-a-kind pieces", text: "Beaded and finished by hand" },
];

const CATEGORIES = [
  { label: "Festive lehengas", image: "/images/photos/cat-lehenga.webp", href: "/products/red-bandhani-lehenga" },
  { label: "Fishtail lehengas", image: "/images/photos/cat-fishtail.webp", href: "/products/taupe-beaded-fishtail-lehenga" },
  { label: "Sharara sets", image: "/images/photos/cat-sharara-2.webp", href: "/products/lime-maroon-sharara-set" },
  { label: "Cocktail sets", image: "/images/photos/cat-cocktail.webp", href: "/products/butterfly-effect-set" },
];

const STEPS = [
  { title: "Bring the idea", text: "A photo, a sketch or just a colour. Or pick a design from the rail." },
  { title: "Get measured", text: `We take your measurements at the atelier, or guide you through it on ${CHAT}.` },
  { title: "Come for a trial", text: "Try it on before it's final. We adjust until it sits right." },
  { title: "Wear it", text: "Most outfits are ready in 2 to 3 weeks. Bridal takes a little longer." },
];

export default function Home() {
  return (
    <>
      <Reveal />
      <HeroSlider />

      <section className="cats container" id="categories">
        <div className="cats__intro">
          <h2 className="section__title">What would you like made?</h2>
          <p>Start with a shape. The colour, fabric and work can all be changed.</p>
        </div>
        <div className="cats__list">
          {CATEGORIES.map((c) => (
            <Link key={c.label} href={c.href} className="cat">
              <span className="cat__img">
                <Image src={c.image} alt="" fill quality={90} sizes="(max-width: 700px) 46vw, 210px" />
              </span>
              <span className="cat__label">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container" id="most-loved">
        <div className="section__head" id="new-arrivals">
          <h2 className="section__title">The festive rail</h2>
        </div>
        <div className="rail">
          {/* three products on wide screens; on phones a swipeable row with all of them */}
          <div className="rail__products">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <div className="rail__side">
            <a
              className="rail__tile"
              href={chatLink("Hi Dakini, I like one of the outfits on your website. Can you make it in another colour?")}
              target="_blank"
              rel="noreferrer"
            >
              <span>Love the design, not the colour?</span>
              <b>Ask for yours &rarr;</b>
            </a>
            <div className="rail__mini">
              <LoopVideo name="reel-card" label="A beaded leaf blouse and patchwork skirt by Dakini, in motion" />
            </div>
            <div className="rail__mini">
              <LoopVideo name="devika" label="Devika Arora in a red lace corset and draped skirt by Dakini" />
            </div>
          </div>
        </div>
      </section>

      <section className="promos container">
        <div className="promo promo--bridal">
          <div className="promo__img">
            <LoopVideo name="engagement" label="Shweta in Dakini on her engagement day" />
          </div>
          <div className="promo__copy">
            <h2>Getting married this season?</h2>
            <p>Bridal orders need more time than the rest. Come in early and we&rsquo;ll plan the fabric, the work and the fittings around your dates.</p>
            <a className="btn btn--cream" href={chatLink("Hi Dakini, I'm getting married and would like to book a bridal appointment.")} target="_blank" rel="noreferrer">
              Book a bridal appointment
            </a>
          </div>
        </div>
        <div className="promo promo--idea">
          <div className="promo__copy">
            <h2>Saved a photo you love?</h2>
            <p>Send it to us on {CHAT}. We&rsquo;ll tell you what it takes to make it, and what it will cost.</p>
            <a className="btn btn--outline" href={chatLink("Hi Dakini, I have a design in mind. Sending you a photo.")} target="_blank" rel="noreferrer">
              Send your idea
            </a>
          </div>
        </div>
      </section>

      <section className="process" id="how-it-works">
        <div className="container">
          <h2 className="section__title">How made to measure works</h2>
        </div>
        <MeasuringTape />
        <ol className="container process__steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" aria-label="Why order from Dakini">
        <ul className="facts container">
          {FACTS.map((f) => (
            <li key={f.title}>
              <f.icon />
              <div>
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container closer-look" id="handwork">
        <div className="section__head">
          <h2 className="section__title">Look closer at the handwork</h2>
        </div>
        <CloserLook />
      </section>

      <section className="customers">
        <div className="container customers__head">
          <h2 className="section__title">Seen in Dakini</h2>
          {STORE.rating ? (
            <a href={STORE.rating.link} target="_blank" rel="noreferrer">
              <span className="stars" aria-hidden="true">★★★★★</span> {STORE.rating.stars} from {STORE.rating.count} Google reviews
            </a>
          ) : (
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">
              More on Instagram, @{STORE.instagram}
            </a>
          )}
        </div>
        <CustomerLooks />
      </section>

      <section className="about container" id="story">
        <div className="about__photo">
          <Image src="/images/photos/founder.webp" alt="The founder of Dakini in a cream corset and draped skirt" fill quality={90} sizes="(max-width: 700px) 58vw, 530px" />
        </div>
        <div className="about__card">
          <h2 className="section__title">The mind behind Dakini</h2>
          {known(STORE.owner) && <p className="about__owner">{STORE.owner}, founder</p>}
          <p>
            Dakini is a couture atelier in {STORE.area}, made for your inner Dakini. Lace is pinned, beaded and finished by hand, and no two
            pieces have to look the same.
          </p>
          <p>Nothing is stitched until we have your idea and your measurements. Then you try it on, and we adjust it before it&rsquo;s final.</p>
          <a className="about__link" href={chatLink("Hi Dakini, I'd like to talk about an outfit.")} target="_blank" rel="noreferrer">
            Tell us your idea
          </a>
        </div>
        <div className="about__reel">
          <LoopVideo name="founder" label="The founder wearing a blue Dakini set" />
        </div>
      </section>

      <section className="visit container" id="visit">
        <div className="visit__copy">
          <h2 className="section__title">Come in for a fitting</h2>
          <address className="visit__address">
            {known(STORE.address.line1) && (
              <>
                {STORE.address.line1}
                <br />
              </>
            )}
            {STORE.address.line2}
          </address>
          <p>
            {known(STORE.phoneTel) ? (
              <a className="visit__phone" href={`tel:${STORE.phoneTel}`}>
                {STORE.phoneDisplay}
              </a>
            ) : (
              <a className="visit__phone" href={INSTAGRAM} target="_blank" rel="noreferrer">
                @{STORE.instagram}
              </a>
            )}
          </p>
          {!known(STORE.address.line1) && <p className="visit__note">Message us for the exact address and a fitting time that suits you.</p>}
          {known(STORE.hours) && <p>Open {STORE.hours}</p>}
          <div className="visit__ctas">
            <a className="btn btn--dark" href={chatLink("Hi Dakini, I'd like to book a fitting appointment.")} target="_blank" rel="noreferrer">
              Book on {CHAT}
            </a>
            <a className="btn btn--outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${known(STORE.address.line1) ? `${STORE.fullName}, ${STORE.address.line1}, ` : ""}${STORE.address.line2}`)}`} target="_blank" rel="noreferrer">
              See the area
            </a>
          </div>
          {STORE.rating && (
            <a className="visit__rating" href={STORE.rating.link} target="_blank" rel="noreferrer">
              <b>{STORE.rating.stars}</b>
              <span>
                <span className="stars" aria-hidden="true">★★★★★</span>
                Read our {STORE.rating.count} Google reviews
              </span>
            </a>
          )}
        </div>
        <div className="visit__media">
          <div className="visit__photo">
            <Image src="/images/photos/studio.webp" alt="Taupe beaded lehenga in the Dakini atelier, with outfits hanging behind" fill quality={90} sizes="(max-width: 700px) 40vw, 250px" />
          </div>
          <div className="visit__map">
            <iframe title="Chhatarpur, New Delhi on Google Maps" src={STORE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
