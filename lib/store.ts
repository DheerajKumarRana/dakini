// All store details in one place, so they are easy to change after meeting the owner.
// Anything written as "[...]" is still to be confirmed and stays hidden on the site until it is filled in.
export const STORE = {
  name: "Dakini",
  fullName: "Dakini Couture",
  owner: "[Owner name]",
  instagram: "dakiniatelier",
  phoneDisplay: "[Phone number]",
  phoneTel: "[+91XXXXXXXXXX]",
  /** digits only with the country code, e.g. "919812345678". Once added, every chat button moves from Instagram to WhatsApp. */
  whatsapp: "[WhatsApp number]",
  area: "Chhatarpur, New Delhi",
  address: {
    line1: "[Shop number and street]",
    line2: "Chhatarpur, New Delhi",
  },
  hours: "[Store timings]",
  email: "[Store email]",
  /** Google rating, e.g. { stars: 4.9, count: 120, link: "https://maps.google.com/..." } */
  rating: null as null | { stars: number; count: number; link: string },
  /** shows the area until the exact address is known */
  mapEmbed: "https://www.google.com/maps?q=Chhatarpur,+New+Delhi&z=14&output=embed",
};

export const known = (v: string) => !v.trim().startsWith("[");

export const INSTAGRAM = `https://www.instagram.com/${STORE.instagram}/`;

/** Where the chat buttons lead, and what to call it in a sentence. */
export const CHAT = known(STORE.whatsapp) ? "WhatsApp" : "Instagram";

/** Opens a chat with the atelier. WhatsApp starts with the message filled in; Instagram opens an empty one. */
export function chatLink(text: string) {
  return CHAT === "WhatsApp" ? `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}` : `https://ig.me/m/${STORE.instagram}`;
}

export type Product = {
  slug: string;
  title: string;
  /** short name for small cards, so it never gets cut off */
  short: string;
  category: "Lehengas" | "Shararas" | "Cocktail";
  /** leave out to show "Price on request" */
  price?: number;
  compareAt?: number;
  image: string;
  badge?: string;
  colour: string;
  fabric: string;
  work: string;
  description: string;
  /** two more photos under the main one on the product page */
  details: { label: string; image: string }[];
};

const photo = (n: string) => `/images/photos/${n}.webp`;

export const PRODUCTS: Product[] = [
  {
    slug: "red-bandhani-lehenga",
    title: "Red Bandhani Lehenga",
    short: "Red Bandhani",
    category: "Lehengas",
    image: photo("red"),
    colour: "Red with a blue border",
    fabric: "[Fabric]",
    work: "Bandhani dupatta, embroidered bootis and a metallic beaded blouse",
    description:
      "A full red lehenga that turns to blue at the hem, worn with a black and red bandhani dupatta. The blouse has embroidered cap sleeves and a beaded edge, and ties open at the back.",
    details: [
      { label: "Back and border", image: photo("red-back") },
      { label: "Blouse and belt", image: photo("red-detail") },
    ],
  },
  {
    slug: "taupe-beaded-fishtail-lehenga",
    title: "Taupe Beaded Fishtail Lehenga",
    short: "Taupe Fishtail",
    category: "Lehengas",
    image: photo("taupe"),
    colour: "Taupe",
    fabric: "[Fabric]",
    work: "Lines of beadwork that follow the shape of the body",
    description:
      "A fishtail lehenga with beaded lines running from the waist to the floor. The cropped blouse is finished with a beaded fringe, and the sheer dupatta carries small bootis all over.",
    details: [
      { label: "Back view", image: photo("taupe-back") },
      { label: "Beadwork", image: photo("taupe-detail") },
    ],
  },
  {
    slug: "butter-gold-lehenga-set",
    title: "Butter Gold Lehenga Set",
    short: "Butter Gold",
    category: "Lehengas",
    image: photo("gold"),
    colour: "Butter gold and ivory",
    fabric: "[Fabric]",
    work: "Embroidered ivory top, gold bootis and tassels at the waist",
    description:
      "A long, fitted ivory top with a scalloped neckline over a softly flared gold lehenga. Easy to move in, with a matching dupatta and a keyhole back.",
    details: [
      { label: "Back view", image: photo("gold-back") },
      { label: "Top and tassels", image: photo("gold-detail") },
    ],
  },
  {
    slug: "champagne-scalloped-lehenga",
    title: "Champagne Scalloped Lehenga",
    short: "Champagne Scallop",
    category: "Lehengas",
    image: photo("champagne"),
    colour: "Champagne",
    fabric: "[Fabric]",
    work: "Sequin and bead embroidery with scalloped edges",
    description:
      "Soft champagne layers with a scalloped, embroidered dupatta and a hem to match. The beaded blouse has a low back that closes with a tie.",
    details: [
      { label: "Blouse back", image: photo("champagne-detail") },
      { label: "Scalloped hem", image: photo("champagne-hem") },
    ],
  },
  {
    slug: "lime-maroon-sharara-set",
    title: "Lime & Maroon Sharara Set",
    short: "Lime & Maroon",
    category: "Shararas",
    image: photo("sharara"),
    colour: "Lime, maroon and multicolour",
    fabric: "[Fabric]",
    work: "Draped strings of beads, mirror details and an embroidered dupatta",
    description:
      "A lime top with rows of coloured beads draped across the front, over a heavily embroidered sharara. The maroon dupatta is worked all over and edged in lime.",
    details: [
      { label: "Beaded top", image: photo("sharara-top") },
      { label: "Sharara and dupatta", image: photo("sharara-hem") },
    ],
  },
  {
    slug: "butterfly-effect-set",
    title: "The Butterfly Effect Set",
    short: "Butterfly Effect",
    category: "Cocktail",
    image: photo("butterfly"),
    colour: "Bronze and rose",
    fabric: "[Fabric]",
    work: "Sequins and beads, draped bead strings at the waist",
    description:
      "A sculpted bronze corset with strings of beads across the waist, and a fishtail skirt that catches the light when you walk. The back laces up.",
    details: [
      { label: "Laced back", image: photo("butterfly-back") },
      { label: "Corset", image: photo("butterfly-detail") },
    ],
  },
  {
    slug: "scarlet-lace-set",
    title: "Scarlet Lace Set",
    short: "Scarlet Lace",
    category: "Cocktail",
    image: photo("lace"),
    colour: "Scarlet",
    fabric: "Lace with a net dupatta",
    work: "Beads and stones sewn onto the lace by hand",
    description:
      "Scarlet lace, draped across the hip and beaded by hand. It comes with a net dupatta edged in scalloped lace.",
    details: [
      { label: "Beading by hand", image: photo("lace-beads") },
      { label: "Dupatta edge", image: photo("lace-edge") },
    ],
  },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Custom"];

export function formatPrice(n?: number) {
  return n ? "₹" + n.toLocaleString("en-IN") : "Price on request";
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
