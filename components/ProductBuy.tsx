"use client";

import { useState } from "react";
import { CHAT, SIZES, STORE, chatLink, formatPrice, type Product } from "@/lib/store";
import { ChatIcon } from "./Icons";

export default function ProductBuy({ p }: { p: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const msg = `Hi Dakini, I'd like to order the ${p.title}${p.price ? ` (${formatPrice(p.price)})` : ""}${size ? `, size ${size}` : ""}, quantity ${qty}.`;

  return (
    <div className="buy">
      <div className="buy__row">
        <span className="buy__label">
          Size{size ? `: ${size}` : ""}
        </span>
        <span className="buy__hint">Size guide</span>
      </div>
      <div className="buy__sizes" role="radiogroup" aria-label="Size">
        {SIZES.map((s) => (
          <button key={s} role="radio" aria-checked={size === s} className={size === s ? "is-active" : ""} onClick={() => setSize(s)}>
            {s}
          </button>
        ))}
      </div>
      {size === "Custom" && <p className="buy__note">We&rsquo;ll take your measurements on {CHAT} or at a fitting in the atelier.</p>}

      <div className="buy__actions">
        <div className="qty" aria-label="Quantity">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
        </div>
        <button
          className="btn btn--dark btn--wide"
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? "Added to bag ✓" : "Add to bag"}
        </button>
      </div>
      <a className={`btn btn--${CHAT.toLowerCase()} btn--block`} href={chatLink(msg)} target="_blank" rel="noreferrer">
        Order on {CHAT}
      </a>
      <a className="btn btn--outline btn--block" href={chatLink(`Hi Dakini, I'd like to book a trial fitting for the ${p.title}.`)} target="_blank" rel="noreferrer">
        Book a trial fitting at the atelier
      </a>

      {/* Phone-only sticky bar, like the Tikuli theme's mobile add-to-cart */}
      <div className="buybar">
        <div className="buybar__price">
          <strong>{formatPrice(p.price)}</strong>
          <span>{size ? `Size ${size}` : "Select size above"}</span>
        </div>
        <button
          className="btn btn--dark"
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? "Added ✓" : "Add to bag"}
        </button>
        <a className={`buybar__wa buybar__wa--${CHAT.toLowerCase()}`} href={chatLink(msg)} target="_blank" rel="noreferrer" aria-label={`Order on ${CHAT}`}>
          <ChatIcon size={24} />
        </a>
      </div>

      <ul className="buy__perks">
        <li>Stitched to your measurements</li>
        <li>Trial fitting at our atelier in {STORE.area}</li>
        <li>Ships across India</li>
      </ul>
    </div>
  );
}
