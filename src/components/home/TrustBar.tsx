"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

// width/height = the box each logo is displayed in on zozo (max 120×50, ratio kept).
const clients = [
  { src: "/images/clients/sephora.svg", name: "Sephora", width: 120, height: 16 },
  { src: "/images/clients/lidl.webp", name: "Lidl", width: 51, height: 50 },
  { src: "/images/clients/aldi.webp", name: "Aldi", width: 48, height: 50 },
  { src: "/images/clients/bvlgari.svg", name: "Bvlgari", width: 120, height: 13 },
  { src: "/images/clients/aramis-auto.webp", name: "Aramis Auto", width: 78, height: 50 },
  { src: "/images/clients/but.webp", name: "BUT", width: 50, height: 50 },
  { src: "/images/clients/le-kiosque-a-pizza.svg", name: "Le Kiosque à Pizza", width: 101, height: 50 },
  { src: "/images/clients/foussier.webp", name: "Foussier", width: 50, height: 50 },
  { src: "/images/clients/ciblex.webp", name: "Ciblex", width: 120, height: 25 },
  {
    src: "/images/clients/assurance-maladie-installation-alarme-montpellier.webp",
    name: "l'Assurance Maladie",
    width: 113,
    height: 50,
  },
  { src: "/images/clients/scholler.webp", name: "Scholler", width: 78, height: 50 },
];

// The track holds 3 copies of the logos and slides by one copy per loop (seamless up to ~3300px wide).
const copies = [0, 1, 2];

const highlight = "rounded-[0.25rem] bg-gold/25 px-2 py-[0.2rem] font-semibold text-navy";

// Same fade-in + slide-up as the hero (Hero.tsx), continuing its sequence: title, text, list, review badge and
// button, then this strip's line and its logos. Disabled for reduced motion.
const fadeUp =
  "[transform:translateY(1.875rem)] opacity-0 animate-hero-fade-in-up motion-reduce:[transform:none] motion-reduce:animate-none motion-reduce:opacity-100";

export function TrustBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  // Desktop hover eases the scroll down to 25% speed, then back to 100% on leave.
  const easeSpeedTo = (target: number) => {
    if (!window.matchMedia("(min-width: 769px)").matches) return;
    const anim = trackRef.current?.getAnimations()[0];
    if (!anim) return;
    cancelAnimationFrame(rafRef.current);
    const step = () => {
      const rate = anim.playbackRate + (target - anim.playbackRate) * 0.08;
      anim.playbackRate = Math.abs(target - rate) < 0.005 ? target : rate;
      if (anim.playbackRate !== target) rafRef.current = requestAnimationFrame(step);
    };
    step();
  };

  return (
    <section
      id="confiance"
      className="overflow-hidden bg-[#f8f9fa] px-8 py-6 text-center [line-height:normal] max-md:px-4 max-md:py-8"
    >
      <p className={`mb-4 text-[1.25rem] text-[#333] max-md:text-[1rem] ${fadeUp} [animation-delay:0.7s]`}>
        <span className="text-[1.4rem] font-bold max-md:text-[1.2rem]">+1000</span>{" "}
        <span className={highlight}>particuliers</span> et <span className={highlight}>professionnels</span> nous font
        confiance
      </p>

      {/* The fade is on this wrapper, not on the track below: the track's transform is the scrolling animation. */}
      <div
        className={`relative w-full overflow-hidden ${fadeUp} [animation-delay:0.8s]`}
        onMouseEnter={() => easeSpeedTo(0.25)}
        onMouseLeave={() => easeSpeedTo(1)}
      >
        <div
          ref={trackRef}
          className="flex w-max animate-trust-marquee max-[769px]:[animation-duration:28.12s] max-md:[animation-duration:23.22s] motion-reduce:animate-none"
        >
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className="flex shrink-0 gap-16 pr-16 max-md:gap-8 max-md:pr-8"
            >
              {clients.map((c) => (
                <li key={c.src} className="flex h-[3.75rem] min-w-[7.5rem] shrink-0 items-center justify-center">
                  <Image
                    src={c.src}
                    alt={`Logo ${c.name}, client ${site.name}`}
                    width={c.width}
                    height={c.height}
                    // Shown bigger on big screens (rem): ask for a big enough file there, else it gets blurry.
                    sizes={`(min-width: 1537px) ${(c.width / 15.36).toFixed(2)}vw, ${c.width}px`}
                    style={{ width: `${c.width / 16}rem`, height: `${c.height / 16}rem` }} // rem: grows with the site on big screens
                    className="object-contain opacity-85 transition-all duration-300 ease-[ease] hover:scale-105 hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
