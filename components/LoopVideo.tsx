"use client";

import { useEffect, useRef } from "react";

/** Silent loop from /public/video. Plays only while on screen, and not for people who prefer less motion. */
export default function LoopVideo({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  return <video ref={ref} src={`/video/${name}.mp4`} poster={`/video/${name}.webp`} muted loop playsInline preload="metadata" aria-label={label} />;
}
